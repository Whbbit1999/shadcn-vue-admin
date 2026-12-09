<script setup lang="ts">
import type { AcceptableValue } from 'reka-ui'

import { CheckIcon } from '@lucide/vue'
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useColorModeConfig } from '@/composables/use-color-mode-config'

const { colorMode, options, activeIcon, setColorMode } = useColorModeConfig()
const { t } = useI18n()

function handleModeChange(value: AcceptableValue) {
  if (value === 'light' || value === 'dark' || value === 'auto')
    setColorMode(value)
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button
        variant="outline"
        size="icon-sm"
        :aria-label="t('theme.toggleTheme')"
        :title="t('theme.toggleTheme')"
      >
        <component :is="activeIcon" />
        <span class="sr-only">{{ t('theme.toggleTheme') }}</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuRadioGroup :model-value="colorMode" @update:model-value="handleModeChange">
        <DropdownMenuRadioItem
          v-for="item in options"
          :key="item.value"
          :value="item.value"
        >
          <template #indicator-icon>
            <CheckIcon class="size-3.5" />
          </template>
          <component :is="item.icon" />
          <span>{{ t(item.labelKey) }}</span>
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
