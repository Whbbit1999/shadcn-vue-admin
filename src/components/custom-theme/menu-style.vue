<script setup lang="ts">
import type { Component } from 'vue'

import { useColorMode } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import type { NavigationMode } from '@/stores/sidebar-config'

import { useSidebarConfigStore } from '@/stores/sidebar-config'

import MenuCollapsibleSvg from './previews/menu-collapsible-svg.vue'
import MenuVercelSvg from './previews/menu-vercel-svg.vue'

const sidebarConfigStore = useSidebarConfigStore()
const { navigationMode } = storeToRefs(sidebarConfigStore)
const mode = useColorMode()
const { t } = useI18n()

const menuStyles: Array<{
  value: NavigationMode
  labelKey: string
  descriptionKey: string
  preview: Component
}> = [
  {
    value: 'collapsible',
    labelKey: 'theme.menuStyles.collapsible',
    descriptionKey: 'theme.menuStyles.collapsibleDescription',
    preview: MenuCollapsibleSvg,
  },
  {
    value: 'vercel',
    labelKey: 'theme.menuStyles.vercel',
    descriptionKey: 'theme.menuStyles.vercelDescription',
    preview: MenuVercelSvg,
  },
]

function handleMenuStyleChange(style: NavigationMode) {
  sidebarConfigStore.setNavigationMode(style)
}
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="menu-style-label" class="text-xs font-medium">
      {{ t('theme.menuStyle') }}
    </div>
    <div role="group" aria-labelledby="menu-style-label" class="grid grid-cols-2 gap-2.5 py-1.5">
      <button
        v-for="style in menuStyles"
        :key="style.value"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="navigationMode === style.value"
        :title="t(style.descriptionKey)"
        @click="handleMenuStyleChange(style.value)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="navigationMode === style.value ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <component
            :is="style.preview"
            :theme="mode"
            class="block w-full h-auto"
          />
        </div>
        <span
          class="text-xs transition-colors"
          :class="navigationMode === style.value ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ t(style.labelKey) }}
        </span>
      </button>
    </div>
  </div>
</template>
