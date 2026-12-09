<script setup lang="ts">
import type { BasicColorSchema } from '@vueuse/core'

import { useI18n } from 'vue-i18n'

import { CommandGroup, CommandItem } from '@/components/ui/command'
import { useColorModeConfig } from '@/composables/use-color-mode-config'

import CommandItemHasIcon from './command-item-has-icon.vue'

const emit = defineEmits<{
  click: []
}>()

const { options, setColorMode } = useColorModeConfig()
const { t } = useI18n()

function handleSelect(mode: BasicColorSchema) {
  setColorMode(mode)
  emit('click')
}
</script>

<template>
  <CommandGroup :heading="t('commandMenu.theme')">
    <CommandItem
      v-for="item in options"
      :key="item.value"
      :value="t(item.labelKey)"
      @click="handleSelect(item.value)"
    >
      <CommandItemHasIcon :name="t(item.labelKey)" :icon="item.icon" />
    </CommandItem>
  </CommandGroup>
</template>
