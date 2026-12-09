<script setup lang="ts">
import type { BasicColorSchema } from '@vueuse/core'
import type { Component } from 'vue'

import { useI18n } from 'vue-i18n'

import { useColorModeConfig } from '@/composables/use-color-mode-config'

import ColorDarkSvg from './previews/color-dark-svg.vue'
import ColorLightSvg from './previews/color-light-svg.vue'
import ColorSystemSvg from './previews/color-system-svg.vue'

const { options, setColorMode, isActive } = useColorModeConfig()
const { t } = useI18n()

const previewMap: Record<BasicColorSchema, Component> = {
  light: ColorLightSvg,
  dark: ColorDarkSvg,
  auto: ColorSystemSvg,
}
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="color-mode-label" class="text-xs font-medium">
      {{ t('theme.colorMode') }}
    </div>
    <div role="group" aria-labelledby="color-mode-label" class="grid grid-cols-3 gap-2.5 py-1.5">
      <button
        v-for="item in options"
        :key="item.value"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="isActive(item.value)"
        @click="setColorMode(item.value)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="isActive(item.value) ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <component :is="previewMap[item.value]" class="block w-full h-auto" />
        </div>
        <span
          class="text-xs transition-colors"
          :class="isActive(item.value) ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ t(item.labelKey) }}
        </span>
      </button>
    </div>
  </div>
</template>
