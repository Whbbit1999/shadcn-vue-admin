<script setup lang="ts">
import type { Component } from 'vue'

import { useColorMode } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import type { ContentLayout } from '@/constants/themes'

import { CONTENT_LAYOUTS } from '@/constants/themes'
import { useThemeStore } from '@/stores/theme'

import LayoutCenteredSvg from './previews/layout-centered-svg.vue'
import LayoutFullSvg from './previews/layout-full-svg.vue'

const themeStore = useThemeStore()
const { setContentLayout } = themeStore
const { contentLayout } = storeToRefs(themeStore)
const mode = useColorMode()
const { t } = useI18n()

const layoutPreviews: Record<ContentLayout, Component> = {
  full: LayoutFullSvg,
  centered: LayoutCenteredSvg,
}
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="content-layout-label" class="text-xs font-medium">
      {{ t('theme.contentLayout') }}
    </div>
    <div role="group" aria-labelledby="content-layout-label" class="grid grid-cols-2 gap-2.5 py-1.5">
      <button
        v-for="layout in CONTENT_LAYOUTS"
        :key="layout.value"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="contentLayout === layout.value"
        @click="setContentLayout(layout.value)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="contentLayout === layout.value ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <component
            :is="layoutPreviews[layout.value]"
            :theme="mode"
            class="block w-full h-auto"
          />
        </div>
        <span
          class="text-xs transition-colors"
          :class="contentLayout === layout.value ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ t(`theme.layouts.${layout.value}`) }}
        </span>
      </button>
    </div>
  </div>
</template>
