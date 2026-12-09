<script setup lang="ts">
import PreviewSvgFrame from './preview-svg-frame.vue'

withDefaults(defineProps<{
  theme?: 'light' | 'dark' | 'auto'
  ariaLabel?: string
}>(), {
  theme: 'auto',
})
</script>

<template>
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-layout-centered" :theme="theme" :aria-label="ariaLabel">
    <!-- Peeking back card -->
    <rect
      x="28"
      y="15"
      width="104"
      height="78"
      rx="11"
      fill="var(--surface-back)"
      stroke="var(--card-stroke)"
      stroke-width="1"
    />

    <!-- Miniature app window -->
    <g :filter="`url(#${prefix}-shadow)`">
      <rect x="18" y="21" width="124" height="82" rx="11" fill="var(--surface)" />

      <g :clip-path="`url(#${prefix}-win-clip)`">
        <rect x="18" y="21" width="124" height="18" fill="var(--tabbar)" />
        <line x1="18" y1="39" x2="142" y2="39" stroke="var(--card-stroke)" stroke-width="1" />
        <rect x="23" y="24" width="46" height="12" rx="5" fill="var(--surface)" />
        <rect x="28" y="28" width="30" height="4" rx="2" fill="var(--bar)" />
        <!-- Remix contract-left-right-line -->
        <path
          d="M5 17.5L3.58579 16.0858L7.67158 12L3.58579 7.91421L5 6.5L10.5 12L5 17.5ZM19 17.5L13.5 12L19 6.5L20.4142 7.91421L16.3284 12L20.4142 16.0858L19 17.5Z"
          fill="var(--icon-sec)"
          transform="translate(128 26) scale(0.3333)"
        />

        <!-- Narrow docked sidebar -->
        <rect x="18" y="39" width="26" height="64" fill="var(--slot)" />
        <line x1="44" y1="39" x2="44" y2="103" stroke="var(--card-stroke)" stroke-width="1" />
        <rect x="23" y="46" width="16" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="23" y="56" width="14" height="4" rx="2" fill="var(--bar)" />
        <rect x="23" y="64" width="16" height="4" rx="2" fill="var(--bar)" />
        <rect x="23" y="72" width="12" height="4" rx="2" fill="var(--bar)" />

        <!-- Subtle container gutter guides -->
        <line x1="63" y1="44" x2="63" y2="98" stroke="var(--card-stroke)" stroke-width="1" stroke-dasharray="2 2" />
        <line x1="123" y1="44" x2="123" y2="98" stroke="var(--card-stroke)" stroke-width="1" stroke-dasharray="2 2" />

        <!-- Single accent centered hero banner -->
        <g :class="`${prefix}-cta`">
          <rect x="67" y="45" width="52" height="16" rx="5" fill="var(--accent)" />
          <rect x="73" y="51" width="26" height="4" rx="2" fill="var(--accent-fg)" />
        </g>

        <!-- Centered content cards -->
        <rect x="67" y="66" width="24" height="14" rx="4" fill="var(--slot)" />
        <rect x="95" y="66" width="24" height="14" rx="4" fill="var(--slot)" />
        <rect x="67" y="84" width="52" height="13" rx="4" fill="var(--slot)" />
        <rect x="73" y="88.5" width="32" height="4" rx="2" fill="var(--bar)" />
      </g>

      <rect
        x="18.5"
        y="21.5"
        width="123"
        height="81"
        rx="10.5"
        fill="none"
        stroke="var(--card-stroke)"
        stroke-width="1"
      />
    </g>
  </PreviewSvgFrame>
</template>
