<script setup lang="ts">
import type { Component } from 'vue'

import { useColorMode } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import type { SidebarProps } from '@/components/ui/sidebar'

import { useSidebarConfigStore } from '@/stores/sidebar-config'

import AsideFloatingSvg from './previews/aside-floating-svg.vue'
import AsideInsetSvg from './previews/aside-inset-svg.vue'
import AsideSidebarSvg from './previews/aside-sidebar-svg.vue'

const sidebarConfigStore = useSidebarConfigStore()
const { asideVariant } = storeToRefs(sidebarConfigStore)
const mode = useColorMode()
const { t } = useI18n()

const variants = [
  { value: 'sidebar', labelKey: 'theme.asideVariants.sidebar', preview: AsideSidebarSvg },
  { value: 'inset', labelKey: 'theme.asideVariants.inset', preview: AsideInsetSvg },
  { value: 'floating', labelKey: 'theme.asideVariants.floating', preview: AsideFloatingSvg },
] satisfies { value: SidebarProps['variant'], labelKey: string, preview: Component }[]
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="aside-variant-label" class="text-xs font-medium">
      {{ t('theme.asideVariant') }}
    </div>
    <div role="group" aria-labelledby="aside-variant-label" class="grid grid-cols-3 gap-2.5 py-1.5">
      <button
        v-for="variant in variants"
        :key="variant.value"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="asideVariant === variant.value"
        @click="sidebarConfigStore.setAsideVariant(variant.value)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="asideVariant === variant.value ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <component
            :is="variant.preview"
            :theme="mode"
            class="block w-full h-auto"
          />
        </div>
        <span
          class="text-xs transition-colors"
          :class="asideVariant === variant.value ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ t(variant.labelKey) }}
        </span>
      </button>
    </div>
  </div>
</template>
