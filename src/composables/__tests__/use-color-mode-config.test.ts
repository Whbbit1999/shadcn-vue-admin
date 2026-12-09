// @vitest-environment happy-dom
import { MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'
import { beforeEach, describe, expect, it } from 'vitest'

import { COLOR_MODE_OPTIONS, useColorModeConfig } from '../use-color-mode-config'

describe('useColorModeConfig', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('exposes the shared light, dark, and system color mode options', () => {
    const { options } = useColorModeConfig()

    expect(options).toBe(COLOR_MODE_OPTIONS)
    expect(options.map(option => option.value)).toEqual(['light', 'dark', 'auto'])
    expect(options.map(option => option.labelKey)).toEqual([
      'theme.modes.light',
      'theme.modes.dark',
      'theme.modes.system',
    ])
  })

  it('updates stored colorMode, activeOption, activeIcon, and isActive across all modes', () => {
    const { colorMode, activeOption, activeIcon, setColorMode, isActive } = useColorModeConfig()

    setColorMode('light')
    expect(colorMode.value).toBe('light')
    expect(activeOption.value.value).toBe('light')
    expect(activeIcon.value).toBe(SunIcon)
    expect(isActive('light')).toBe(true)
    expect(isActive('dark')).toBe(false)
    expect(isActive('auto')).toBe(false)

    setColorMode('dark')
    expect(colorMode.value).toBe('dark')
    expect(activeOption.value.value).toBe('dark')
    expect(activeIcon.value).toBe(MoonIcon)
    expect(isActive('dark')).toBe(true)

    setColorMode('auto')
    expect(colorMode.value).toBe('auto')
    expect(activeOption.value.value).toBe('auto')
    expect(activeIcon.value).toBe(SunMoonIcon)
    expect(isActive('auto')).toBe(true)
    expect(isActive('light')).toBe(false)
    expect(isActive('dark')).toBe(false)
  })
})
