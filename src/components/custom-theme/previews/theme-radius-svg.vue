<script setup lang="ts">
import { computed } from 'vue'

import type { Radius } from '@/constants/themes'

import PreviewSvgFrame from './preview-svg-frame.vue'

const props = withDefaults(defineProps<{
  radius: Radius
  theme?: 'light' | 'dark' | 'auto'
  ariaLabel?: string
}>(), {
  theme: 'auto',
})

const CARD_RX_MAP: Record<Radius, number> = {
  0: 0,
  0.25: 7,
  0.5: 14,
  0.75: 22,
  1: 32,
}

const BUTTON_RX_MAP: Record<Radius, number> = {
  0: 0,
  0.25: 4,
  0.5: 8,
  0.75: 13,
  1: 18,
}

const cardRx = computed(() => CARD_RX_MAP[props.radius])
const buttonRx = computed(() => BUTTON_RX_MAP[props.radius])
</script>

<template>
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-theme-radius" :theme="theme" :aria-label="ariaLabel">
    <!-- Miniature card demonstrating corner radius -->
    <g :filter="`url(#${prefix}-shadow)`">
      <rect
        x="20"
        y="20"
        width="120"
        height="80"
        :rx="cardRx"
        fill="var(--surface)"
        stroke="var(--card-stroke)"
        stroke-width="1"
      />

      <!-- Inner accent UI element with proportional radius -->
      <g :class="`${prefix}-cta`">
        <rect
          x="38"
          y="42"
          width="84"
          height="36"
          :rx="buttonRx"
          fill="var(--accent)"
        />
        <rect x="60" y="57.5" width="40" height="5" rx="2.5" fill="var(--accent-fg)" />
      </g>
    </g>
  </PreviewSvgFrame>
</template>
