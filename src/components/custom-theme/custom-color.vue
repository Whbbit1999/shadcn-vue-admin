<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import { useColorModeConfig } from '@/composables/use-color-mode-config'
import { THEME_PRIMARY_COLORS } from '@/constants/themes'
import { useThemeStore } from '@/stores/theme'

import ThemeColorSvg from './previews/theme-color-svg.vue'

const themeStore = useThemeStore()
const { setTheme } = themeStore
const { theme: activeTheme } = storeToRefs(themeStore)
const { resolvedColorMode } = useColorModeConfig()
const { t } = useI18n()
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="theme-color-label" class="text-xs font-medium">
      {{ t('theme.color') }}
    </div>
    <div role="group" aria-labelledby="theme-color-label" class="grid grid-cols-4 gap-2 py-1.5">
      <button
        v-for="item in THEME_PRIMARY_COLORS"
        :key="item.theme"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="activeTheme === item.theme"
        @click="setTheme(item.theme)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="activeTheme === item.theme ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <ThemeColorSvg
            :theme-name="item.theme"
            :theme="resolvedColorMode"
            class="block w-full h-auto"
          />
        </div>
        <span
          class="text-xs transition-colors"
          :class="activeTheme === item.theme ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ t(`theme.colors.${item.theme}`) }}
        </span>
      </button>
    </div>
  </div>
</template>
