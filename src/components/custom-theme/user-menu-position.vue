<script setup lang="ts">
import { PanelLeftIcon, PanelTopIcon } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import type { UserMenuPosition } from '@/stores/sidebar-config'

import { Button } from '@/components/ui/button'
import { useSidebarConfigStore } from '@/stores/sidebar-config'

const sidebarConfigStore = useSidebarConfigStore()
const { userMenuPosition } = storeToRefs(sidebarConfigStore)
const { t } = useI18n()

const positions = [
  {
    value: 'sidebar',
    labelKey: 'theme.userMenuPositions.sidebar',
    icon: PanelLeftIcon,
  },
  {
    value: 'header',
    labelKey: 'theme.userMenuPositions.header',
    icon: PanelTopIcon,
  },
] satisfies Array<{
  value: UserMenuPosition
  labelKey: string
  icon: typeof PanelTopIcon
}>
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="user-menu-position-label" class="text-xs font-medium">
      {{ t('theme.userMenuPosition') }}
    </div>
    <div role="group" aria-labelledby="user-menu-position-label" class="grid grid-cols-2 gap-2 py-1.5">
      <Button
        v-for="position in positions"
        :key="position.value"
        variant="outline"
        class="justify-center h-8 px-3"
        :class="userMenuPosition === position.value ? 'border-foreground border-2' : ''"
        :aria-pressed="userMenuPosition === position.value"
        @click="sidebarConfigStore.setUserMenuPosition(position.value)"
      >
        <component :is="position.icon" class="size-4" />
        {{ t(position.labelKey) }}
      </Button>
    </div>
  </div>
</template>
