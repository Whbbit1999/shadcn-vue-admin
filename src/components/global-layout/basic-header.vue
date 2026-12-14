<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { cn } from '@/lib/utils'
import { useSidebarConfigStore } from '@/stores/sidebar-config'

import type { LayoutHeaderProps } from './types'

defineProps<LayoutHeaderProps>()

const { asideVariant } = storeToRefs(useSidebarConfigStore())
</script>

<template>
  <header
    :class="cn(
      'flex flex-col md:flex-row gap-2 justify-between py-2',
      sticky ? 'sticky top-14 z-30 -mx-4 px-4 bg-background/95 backdrop-blur-xs supports-backdrop-filter:bg-background/80' : '',
      sticky && asideVariant === 'inset' ? 'md:top-16' : '',
    )"
  >
    <div>
      <h1 class="text-2xl font-bold">
        {{ title }}
      </h1>
      <p v-if="description" class="text-muted-foreground">
        {{ description }}
      </p>
    </div>

    <aside class="flex items-center gap-2 flex-wrap">
      <slot name="actions" />
    </aside>
  </header>
</template>
