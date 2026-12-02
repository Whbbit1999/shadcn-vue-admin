<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

import { CommandGroup, CommandItem } from '@/components/ui/command'
import { navData, otherPages } from '@/constants/sidebar-data'

import type { NavGroup, NavItem } from '../app-sidebar/types'

import CommandItemHasIcon from './command-item-has-icon.vue'

const emit = defineEmits<{
  click: []
}>()

const { t, te } = useI18n()

function getFlatNavItems(navData: NavGroup[]): NavItem[] {
  const flatItems: NavItem[] = []
  navData.forEach((group) => {
    group.items.forEach((item) => {
      if (item.items) {
        flatItems.push(...getFlatNavItems([item as unknown as NavGroup]))
      }
      else {
        flatItems.push(item)
      }
    })
  })
  return flatItems
}

const commands = getFlatNavItems([...navData, ...otherPages])

function translateTitle(title: string) {
  return te(title) ? t(title) : title
}

const router = useRouter()
const route = useRoute()
function commandItemClick(url: string) {
  emit('click')
  if (route.fullPath !== url) {
    router.push(url)
  }
}
</script>

<template>
  <CommandGroup :heading="t('commandMenu.pages')">
    <CommandItem
      v-for="command in commands"
      :key="command.title"
      :value="translateTitle(command.title)"
      @click="commandItemClick(command.url!)"
    >
      <CommandItemHasIcon :name="translateTitle(command.title)" :icon="command.icon" />
    </CommandItem>
  </CommandGroup>
</template>
