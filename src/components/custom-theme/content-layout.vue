<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { CONTENT_LAYOUTS } from '@/constants/themes'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
const { setContentLayout } = themeStore
const { contentLayout } = storeToRefs(themeStore)
const { t } = useI18n()
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <Label for="radius" class="text-xs">
      {{ t('theme.contentLayout') }}
    </Label>
    <div class="grid grid-cols-2 gap-2 py-1.5">
      <Button
        v-for="layout in CONTENT_LAYOUTS" :key="layout.value"
        variant="outline"
        class="justify-center h-8 px-3"
        :class="contentLayout === layout.value ? 'border-foreground border-2' : ''"
        @click="setContentLayout(layout.value)"
      >
        <component :is="layout.icon" />
        {{ t(`theme.layouts.${layout.value}`) }}
      </Button>
    </div>
  </div>
</template>
