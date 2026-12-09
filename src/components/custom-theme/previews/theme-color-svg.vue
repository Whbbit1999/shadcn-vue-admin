<script setup lang="ts">
import type { Theme } from '@/constants/themes'

import PreviewSvgFrame from './preview-svg-frame.vue'

withDefaults(defineProps<{
  themeName: Theme
  theme?: 'light' | 'dark' | 'auto'
  ariaLabel?: string
}>(), {
  theme: 'auto',
})
</script>

<template>
  <PreviewSvgFrame
    v-slot="{ prefix }"
    :id-prefix="`cp-theme-color-${themeName}`"
    :theme="theme"
    :aria-label="ariaLabel"
    :class="[`theme-${themeName}`, { dark: theme === 'dark' }]"
  >
    <!-- Peeking back card -->
    <rect
      x="30"
      y="16"
      width="100"
      height="74"
      rx="12"
      fill="var(--surface-back)"
      stroke="var(--card-stroke)"
      stroke-width="1"
    />

    <!-- Miniature UI card highlighting theme primary & primary-foreground -->
    <g :filter="`url(#${prefix}-shadow)`">
      <rect x="20" y="22" width="120" height="78" rx="12" fill="var(--surface)" />

      <!-- Header row -->
      <circle cx="35" cy="37" r="6" fill="var(--primary)" />
      <rect x="47" y="34" width="44" height="6" rx="3" fill="var(--bar-title)" />

      <!-- Content placeholder rows -->
      <rect x="29" y="50" width="102" height="14" rx="5" fill="var(--slot)" />
      <rect x="35" y="55" width="52" height="4" rx="2" fill="var(--bar)" />

      <!-- Single theme-primary CTA pill -->
      <g :class="`${prefix}-cta`">
        <rect x="29" y="71" width="102" height="19" rx="6" fill="var(--primary)" />
        <rect x="58" y="78.5" width="44" height="4" rx="2" fill="var(--primary-foreground)" />
      </g>

      <rect
        x="20.5"
        y="22.5"
        width="119"
        height="77"
        rx="11.5"
        fill="none"
        stroke="var(--card-stroke)"
        stroke-width="1"
      />
    </g>
  </PreviewSvgFrame>
</template>
