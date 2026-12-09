import type { BasicColorSchema } from '@vueuse/core'
import type { Component } from 'vue'

import { MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'
import { useColorMode } from '@vueuse/core'
import { computed } from 'vue'

export interface ColorModeOption {
  value: BasicColorSchema
  labelKey: string
  icon: Component
}

export const COLOR_MODE_OPTIONS: readonly ColorModeOption[] = [
  { value: 'light', labelKey: 'theme.modes.light', icon: SunIcon },
  { value: 'dark', labelKey: 'theme.modes.dark', icon: MoonIcon },
  { value: 'auto', labelKey: 'theme.modes.system', icon: SunMoonIcon },
]

export function useColorModeConfig() {
  const mode = useColorMode()
  const colorMode = mode.store

  const activeOption = computed<ColorModeOption>(() => {
    return COLOR_MODE_OPTIONS.find(option => option.value === colorMode.value) ?? COLOR_MODE_OPTIONS[2]!
  })

  const activeIcon = computed<Component>(() => activeOption.value.icon)

  function setColorMode(nextMode: BasicColorSchema) {
    colorMode.value = nextMode
  }

  function isActive(targetMode: BasicColorSchema) {
    return colorMode.value === targetMode
  }

  return {
    colorMode,
    resolvedColorMode: mode,
    options: COLOR_MODE_OPTIONS,
    activeOption,
    activeIcon,
    setColorMode,
    isActive,
  }
}
