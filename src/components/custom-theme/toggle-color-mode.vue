<script setup lang="ts">
import type { BasicColorSchema } from '@vueuse/core'
import type { Component } from 'vue'

import { MoonIcon, SunIcon, SunMoonIcon } from '@lucide/vue'
import { useColorMode } from '@vueuse/core'
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

const mode = useColorMode()
const { t } = useI18n()

const colorModes: {
  colorMode: BasicColorSchema
  labelKey: string
  icon: Component
}[] = [
  { colorMode: 'light', labelKey: 'theme.modes.light', icon: SunIcon },
  { colorMode: 'dark', labelKey: 'theme.modes.dark', icon: MoonIcon },
  { colorMode: 'auto', labelKey: 'theme.modes.system', icon: SunMoonIcon },
]

function setColorMode(colorMode: BasicColorSchema) {
  mode.value = colorMode
}
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <Label for="radius" class="text-xs">
      {{ t('theme.colorMode') }}
    </Label>
    <div class="grid grid-cols-3 gap-2 py-1.5">
      <Button
        v-for="item in colorModes" :key="item.colorMode"
        variant="outline"
        class="justify-center items-center h-8 px-3"
        :class="item.colorMode === mode ? 'border-foreground border-2' : ''"
        @click="setColorMode(item.colorMode)"
      >
        <component :is="item.icon" />
        <span class="text-xs">{{ t(item.labelKey) }}</span>
      </Button>
    </div>
  </div>
</template>
