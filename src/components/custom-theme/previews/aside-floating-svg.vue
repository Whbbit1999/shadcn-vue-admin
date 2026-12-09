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
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-aside-floating" :theme="theme" :aria-label="ariaLabel">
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
        <!-- Remix layout-left-line -->
        <path
          d="M21 3C21.5523 3 22 3.44772 22 4V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H21ZM8 5H4V19H8V5ZM20 5H10V19H20V5Z"
          fill="var(--icon)"
          transform="translate(27 26) scale(0.3333)"
        />
        <rect x="38" y="28" width="24" height="4" rx="2" fill="var(--bar)" />

        <!-- Main content -->
        <rect x="64" y="46" width="36" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="64" y="56" width="70" height="18" rx="5" fill="var(--slot)" />
        <rect x="64" y="78" width="70" height="18" rx="5" fill="var(--slot)" />

        <!-- Floating sidebar card with margin + drop shadow -->
        <g :filter="`url(#${prefix}-shadow-sm)`">
          <rect
            x="23"
            y="44"
            width="34"
            height="53"
            rx="7"
            fill="var(--surface)"
            stroke="var(--card-stroke)"
            stroke-width="1"
          />
          <rect :class="`${prefix}-cta`" x="27" y="49" width="26" height="8" rx="3" fill="var(--accent)" />
          <rect x="27" y="61" width="22" height="4" rx="2" fill="var(--bar-title)" />
          <rect x="27" y="69" width="18" height="4" rx="2" fill="var(--bar)" />
          <rect x="27" y="77" width="24" height="4" rx="2" fill="var(--bar)" />
        </g>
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
