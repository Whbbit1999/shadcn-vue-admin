// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { useColorMode } from '@vueuse/core'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { DropdownMenuRadioGroup, DropdownMenuRadioItem } from '@/components/ui/dropdown-menu'
import { i18n } from '@/plugins/i18n'

import ToggleTheme from '../toggle-theme.vue'

describe('toggleTheme', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('displays the matching icon for light, dark, and system (auto) modes', async () => {
    const { store } = useColorMode()
    store.value = 'light'
    await nextTick()

    const wrapper = mount(ToggleTheme, {
      global: {
        plugins: [i18n],
      },
    })

    expect(wrapper.find('button svg').attributes('class')).toContain('lucide-sun')
    expect(wrapper.find('button svg').attributes('class')).not.toContain('moon')

    store.value = 'dark'
    await nextTick()
    expect(wrapper.find('button svg').attributes('class')).toContain('lucide-moon')

    store.value = 'auto'
    await nextTick()
    expect(wrapper.find('button svg').attributes('class')).toContain('lucide-sun-moon')
  })

  it('exposes radio menu items with aria-checked bound to the saved color mode', async () => {
    const { store } = useColorMode()
    store.value = 'auto'
    await nextTick()

    const wrapper = mount(ToggleTheme, {
      attachTo: document.body,
      global: {
        plugins: [i18n],
      },
    })

    // Open dropdown menu via keyboard on trigger
    await wrapper.find('button').trigger('keydown', { key: 'Enter' })
    await nextTick()

    const radioGroup = wrapper.findComponent(DropdownMenuRadioGroup)
    expect(radioGroup.exists()).toBe(true)
    expect(radioGroup.props('modelValue')).toBe('auto')

    const radioItems = wrapper.findAllComponents(DropdownMenuRadioItem)
    expect(radioItems).toHaveLength(3)
    expect(radioItems.map(item => item.props('value'))).toEqual(['auto', 'light', 'dark'])

    const domRadios = Array.from(document.body.querySelectorAll('[role="menuitemradio"]'))
    expect(domRadios).toHaveLength(3)
    expect(domRadios.map(el => el.getAttribute('aria-checked'))).toEqual(['true', 'false', 'false'])

    wrapper.unmount()
  })
})
