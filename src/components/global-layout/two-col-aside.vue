<script setup lang="ts">
import { ChevronsUpDownIcon } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

import type { TwoColAsideNavItem } from './types'

const props = defineProps<{
  nav: TwoColAsideNavItem[]
}>()

const { t, te } = useI18n()
const route = useRoute()
const currentPath = computed(() => route.path)
const activeClass = 'text-primary font-semibold bg-primary/5'

const currentLink = computed(() => props.nav.find(link => link.url === currentPath.value))

function translateTitle(title?: string) {
  if (!title)
    return ''
  return te(title) ? t(title) : title
}
</script>

<template>
  <nav class="flex flex-col gap-2">
    <RouterLink
      v-for="link in props.nav" :key="link.url"
      :to="link.url"
      class="items-center hidden px-2 py-1 rounded-md lg:flex hover:bg-primary/5"
      :class="link.url === currentPath ? activeClass : ''"
    >
      <component :is="link.icon" class="size-4 mr-1" />
      <span>{{ translateTitle(link.title) }}</span>
    </RouterLink>

    <DropdownMenu class="lg:hidden">
      <DropdownMenuTrigger as-child>
        <Button variant="outline" class="w-48 lg:hidden">
          <component :is="currentLink?.icon" class="size-4 mr-1" />
          <span>{{ translateTitle(currentLink?.title) }}</span>
          <ChevronsUpDownIcon class="size-4 ml-auto" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent class="w-48" align="start">
        <DropdownMenuItem
          v-for="link in props.nav" :key="link.url"
          @click="$router.push(link.url)"
        >
          <component :is="link.icon" class="size-4 mr-1" />
          {{ translateTitle(link.title) }}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </nav>
</template>
