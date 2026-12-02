<script setup lang='ts'>
import { ExternalLinkIcon } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'

import { SidebarMenuButton } from '@/components/ui/sidebar'

import type { NavSubItem } from './types'

const props = defineProps<{
  isActive: boolean
  tooltip?: string
  isExternalUrl?: boolean
  menu: NavSubItem
}>()

const { t, te } = useI18n()

function translateText(text?: string) {
  if (!text)
    return ''
  return te(text) ? t(text) : text
}

const translatedTitle = computed(() => translateText(props.menu.title))
const translatedTooltip = computed(() => translateText(props.tooltip))
</script>

<template>
  <SidebarMenuButton
    as-child
    :is-active="isActive"
    :tooltip="translatedTooltip"
  >
    <a v-if="isExternalUrl" :href="menu.url" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2">
      <component :is="menu.icon" v-if="menu.icon" />
      <span>{{ translatedTitle }}</span>
      <ExternalLinkIcon class="w-4 h-4 ml-auto" />
    </a>

    <RouterLink v-else :to="menu.url!" class="flex items-center gap-2">
      <component :is="menu.icon" v-if="menu.icon" />
      <span>{{ translatedTitle }}</span>
    </RouterLink>
  </SidebarMenuButton>
</template>
