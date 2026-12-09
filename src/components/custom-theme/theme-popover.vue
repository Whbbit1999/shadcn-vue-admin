<script setup lang="ts">
import { PaintbrushIcon } from '@lucide/vue'

import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

import AsideVariant from './aside-variant.vue'
import ContentLayout from './content-layout.vue'
import CustomColor from './custom-color.vue'
import CustomRadius from './custom-radius.vue'
import CustomThemeTitle from './custom-theme-title.vue'
import MenuStyle from './menu-style.vue'
import ToggleColorMode from './toggle-color-mode.vue'
import UserMenuPosition from './user-menu-position.vue'
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        size="icon-sm"
        :aria-label="$t('theme.customize')"
        :title="$t('theme.customize')"
      >
        <PaintbrushIcon />
        <span class="sr-only">{{ $t('theme.customize') }}</span>
      </Button>
    </PopoverTrigger>
    <PopoverContent align="end" class="w-96 max-w-[calc(100vw-2rem)] max-h-(--reka-popover-content-available-height) overflow-y-auto">
      <CustomThemeTitle />
      <CustomColor />
      <CustomRadius />
      <ToggleColorMode />
      <ContentLayout />
      <AsideVariant />
      <MenuStyle />
      <UserMenuPosition />
    </PopoverContent>
  </Popover>
</template>
