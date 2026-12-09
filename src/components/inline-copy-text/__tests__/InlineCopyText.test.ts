// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp, h, nextTick, ref } from 'vue'

import { DEFAULT_LOCALE, setAppLocale } from '@/plugins/i18n'

import InlineCopyText from '../InlineCopyText.vue'
import {
  inlineCopyTextVariants,
  isMonospaceVariant,
  resolveInlineCopyTextSize,
} from '../variants'

const clipboardState = {
  copied: ref(false),
  isSupported: ref(true),
  copy: vi.fn<() => Promise<void>>(),
}

vi.mock('@vueuse/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@vueuse/core')>()
  return {
    ...actual,
    useClipboard: () => clipboardState,
  }
})

function mountInlineCopyText(props: InstanceType<typeof InlineCopyText>['$props']) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp({
    render: () => h(InlineCopyText, props),
  })
  app.mount(container)
  return {
    container,
    unmount: () => {
      app.unmount()
      container.remove()
    },
  }
}

describe('inlineCopyText variants', () => {
  it('identifies monospace variants', () => {
    expect(isMonospaceVariant('mono')).toBe(true)
    expect(isMonospaceVariant('mono-secondary')).toBe(true)
    expect(isMonospaceVariant('body')).toBe(false)
    expect(isMonospaceVariant('secondary')).toBe(false)
  })

  it('resolves sizes for body and monospace variants', () => {
    expect(resolveInlineCopyTextSize('body', undefined)).toBe(inlineCopyTextVariants.size.base)
    expect(resolveInlineCopyTextSize('body', 'xs')).toBe(inlineCopyTextVariants.size.xs)
    expect(resolveInlineCopyTextSize('body', 'lg')).toBe(inlineCopyTextVariants.size.lg)

    expect(resolveInlineCopyTextSize('mono', undefined)).toBe(inlineCopyTextVariants.size.sm)
    expect(resolveInlineCopyTextSize('mono', 'xs')).toBe(inlineCopyTextVariants.size.xs)
    expect(resolveInlineCopyTextSize('mono', 'base')).toBe(inlineCopyTextVariants.size.sm)
    expect(resolveInlineCopyTextSize('mono', 'lg')).toBe(inlineCopyTextVariants.size.base)
  })
})

describe('inlineCopyText component', () => {
  afterEach(() => {
    setAppLocale(DEFAULT_LOCALE)
    clipboardState.copied.value = false
    clipboardState.isSupported.value = true
    clipboardState.copy.mockReset()
  })

  it('copies value, emits copy event, and updates live region', async () => {
    setAppLocale('en')
    const onCopy = vi.fn()
    clipboardState.copy.mockImplementation(async () => {
      clipboardState.copied.value = true
    })

    const { container, unmount } = mountInlineCopyText({
      value: 'ORD-1234',
      onCopy,
    })

    const button = container.querySelector('button')
    expect(button).not.toBeNull()
    expect(button?.disabled).toBe(false)
    expect(button?.className).toContain('inline-flex')
    expect(button?.getAttribute('aria-label')).toBe('Copy ORD-1234')

    button?.click()
    await nextTick()
    await Promise.resolve()
    await nextTick()

    expect(clipboardState.copy).toHaveBeenCalledTimes(1)
    expect(onCopy).toHaveBeenCalledTimes(1)
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toBe('Copied')

    unmount()
  })

  it('uses custom labels without duplicating value in aria-label', () => {
    setAppLocale('en')

    const { container, unmount } = mountInlineCopyText({
      value: 'alice@example.com',
      labels: {
        copyAction: 'Copy email alice@example.com',
        copied: 'Email copied',
      },
    })

    const button = container.querySelector('button')
    expect(button?.getAttribute('aria-label')).toBe('Copy email alice@example.com')

    unmount()
  })

  it('disables button when Clipboard API is unsupported', () => {
    setAppLocale('en')
    clipboardState.isSupported.value = false

    const { container, unmount } = mountInlineCopyText({
      value: 'ORD-9999',
    })

    const button = container.querySelector('button')
    expect(button?.disabled).toBe(true)
    expect(button?.getAttribute('aria-label')).toBe('Your browser does not support Clipboard API: ORD-9999')

    unmount()
  })
})
