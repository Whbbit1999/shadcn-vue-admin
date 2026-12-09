<script setup lang="ts">
import { useColorMode } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import { RADIUS } from '@/constants/themes'
import { useThemeStore } from '@/stores/theme'

import ThemeRadiusSvg from './previews/theme-radius-svg.vue'

const themeStore = useThemeStore()
const { setRadius } = themeStore
const { radius } = storeToRefs(themeStore)
const mode = useColorMode()
const { t } = useI18n()
</script>

<template>
  <div class="space-y-1.5 pt-6">
    <div id="theme-radius-label" class="text-xs font-medium">
      {{ t('theme.radius') }}
    </div>
    <div role="group" aria-labelledby="theme-radius-label" class="grid grid-cols-5 gap-2 py-1.5">
      <button
        v-for="rayon in RADIUS"
        :key="rayon"
        type="button"
        class="group flex flex-col items-center gap-1.5 text-left cursor-pointer focus-visible:outline-none"
        :aria-pressed="rayon === radius"
        @click="setRadius(rayon)"
      >
        <div
          class="w-full p-1 rounded-[14px] border-2 transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring"
          :class="rayon === radius ? 'border-primary' : 'border-muted hover:border-accent-foreground/30'"
        >
          <ThemeRadiusSvg
            :radius="rayon"
            :theme="mode"
            class="block w-full h-auto"
          />
        </div>
        <span
          class="text-xs transition-colors"
          :class="rayon === radius ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'"
        >
          {{ rayon }}
        </span>
      </button>
    </div>
  </div>
</template>
