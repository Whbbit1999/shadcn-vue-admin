<script setup lang="ts">
import type { Component } from 'vue'

import { useColorMode } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import type { UserMenuPosition } from '@/stores/sidebar-config'

import { useSidebarConfigStore } from '@/stores/sidebar-config'

import UserHeaderSvg from './previews/user-header-svg.vue'
import UserSidebarSvg from './previews/user-sidebar-svg.vue'

const sidebarConfigStore = useSidebarConfigStore()
const { userMenuPosition } = storeToRefs(sidebarConfigStore)
const mode = useColorMode()
const { t } = useI18n()

const positions = [
  {
    value: 'sidebar',
    labelKey: 'theme.userMenuPositions.sidebar',
    preview: UserSidebarSvg,
  },
  {
    value: 'header',
    labelKey: 'theme.userMenuPositions.header',
    preview: UserHeaderSvg,
  },
] satisfies Array<{
  value: UserMenuPosition
  labelKey: string
  preview: Component
}>
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="user-menu-position-label" class="text-xs font-medium">
      {{ t('theme.userMenuPosition') }}
    </div>
    <div role="group" aria-labelledby="user-menu-position-label" class="grid grid-cols-2 gap-2.5 py-1.5">
      <button
        v-for="position in positions"
        :key="position.value"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="userMenuPosition === position.value"
        @click="sidebarConfigStore.setUserMenuPosition(position.value)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="userMenuPosition === position.value ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <component
            :is="position.preview"
            :theme="mode"
            class="block w-full h-auto"
          />
        </div>
        <span
          class="text-xs transition-colors"
          :class="userMenuPosition === position.value ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ t(position.labelKey) }}
        </span>
      </button>
    </div>
  </div>
</template>
