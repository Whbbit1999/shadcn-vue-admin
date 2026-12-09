// @vitest-environment happy-dom
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { afterEach, expect, it, vi } from 'vitest'
import { createI18n } from 'vue-i18n'

import en from '@/plugins/i18n/en.json'

import ThemePopover from '../theme-popover.vue'

enableAutoUnmount(afterEach)

const svgModule = vi.hoisted(() => {
  let finishLoading!: () => void
  const loading = new Promise<void>((resolve) => {
    finishLoading = resolve
  })
  return { loading, finishLoading }
})

vi.mock('../previews/preview-svg-frame.vue', async (importOriginal) => {
  await svgModule.loading
  return await importOriginal()
})

it('keeps options focusable while the shared SVG frame loads', async () => {
  const i18n = createI18n({
    legacy: false,
    locale: 'en',
    messages: { en },
  })
  const wrapper = mount(ThemePopover, {
    attachTo: document.body,
    global: { plugins: [createPinia(), i18n] },
  })
  const trigger = wrapper.get('button')
  const content = () => document.querySelector('[data-slot="popover-content"]')

  trigger.element.focus()
  await trigger.trigger('click')
  await vi.waitFor(() => {
    expect(content()?.querySelectorAll('button')).toHaveLength(25)
    expect(content()?.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(25)
    expect(content()?.querySelectorAll('svg')).toHaveLength(0)
    expect(document.activeElement).toBe(content()?.querySelector('button'))
  })

  svgModule.finishLoading()
  await vi.waitFor(() => {
    expect(content()?.querySelectorAll('svg.preview-svg-frame')).toHaveLength(25)
    expect(content()?.querySelectorAll('[data-slot="skeleton"]')).toHaveLength(0)
    expect(document.activeElement).toBe(content()?.querySelector('button'))
  })
})
