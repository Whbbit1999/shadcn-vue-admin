<script setup lang="ts">
import type { AcceptableValue } from 'reka-ui'

import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { LOCALE_OPTIONS, setAppLocale } from '@/plugins/i18n'

const { locale, t } = useI18n()

function handleLocaleChange(val: AcceptableValue) {
  setAppLocale(val)
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button
        variant="outline"
        size="icon-sm"
        :aria-label="t('language.changeLanguage')"
        :title="t('language.changeLanguage')"
      >
        <Icon icon="mdi:translate" />
        <span class="sr-only">{{ t('language.changeLanguage') }}</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuRadioGroup
        :model-value="locale"
        @update:model-value="handleLocaleChange"
      >
        <DropdownMenuRadioItem
          v-for="option in LOCALE_OPTIONS"
          :key="option.value"
          :value="option.value"
        >
          <Icon :icon="option.icon" />
          <span>{{ option.label }}</span>
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
