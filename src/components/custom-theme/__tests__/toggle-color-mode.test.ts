// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'

import { i18n } from '@/plugins/i18n'

import ToggleColorMode from '../toggle-color-mode.vue'

describe('toggleColorMode', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('selects system (auto) instead of resolved light/dark when clicking System', async () => {
    const wrapper = mount(ToggleColorMode, {
      global: {
        plugins: [i18n],
      },
    })

    const buttons = wrapper.findAll('button')
    expect(buttons).toHaveLength(3)

    // Switch to dark first (index 2: auto, light, dark)
    await buttons[2]!.trigger('click')
    expect(buttons[0]!.attributes('aria-pressed')).toBe('false')
    expect(buttons[1]!.attributes('aria-pressed')).toBe('false')
    expect(buttons[2]!.attributes('aria-pressed')).toBe('true')

    // Switch to system (auto, index 0)
    await buttons[0]!.trigger('click')
    expect(buttons[0]!.attributes('aria-pressed')).toBe('true')
    expect(buttons[1]!.attributes('aria-pressed')).toBe('false')
    expect(buttons[2]!.attributes('aria-pressed')).toBe('false')
  })
})
