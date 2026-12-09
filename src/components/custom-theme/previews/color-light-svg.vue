<script setup lang="ts">
import PreviewSvgFrame from './preview-svg-frame.vue'

defineProps<{
  ariaLabel?: string
}>()
</script>

<template>
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-color-light" theme="light" :aria-label="ariaLabel">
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

        <rect x="23" y="24" width="48" height="12" rx="5" fill="var(--surface)" />
        <rect x="28" y="28" width="32" height="4" rx="2" fill="var(--bar)" />
        <rect x="77" y="28" width="20" height="4" rx="2" fill="var(--bar)" />

        <rect x="18" y="39" width="34" height="64" fill="var(--slot)" />
        <line x1="52" y1="39" x2="52" y2="103" stroke="var(--card-stroke)" stroke-width="1" />
        <rect x="24" y="46" width="22" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="24" y="56" width="18" height="4" rx="2" fill="var(--bar)" />
        <rect x="24" y="64" width="20" height="4" rx="2" fill="var(--bar)" />
        <rect x="24" y="72" width="15" height="4" rx="2" fill="var(--bar)" />

        <rect x="60" y="46" width="36" height="22" rx="6" fill="var(--slot)" />
        <rect x="66" y="52" width="18" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="66" y="60" width="24" height="4" rx="2" fill="var(--bar)" />

        <rect x="100" y="46" width="34" height="22" rx="6" fill="var(--slot)" />
        <rect x="106" y="52" width="16" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="106" y="60" width="22" height="4" rx="2" fill="var(--bar)" />

        <rect x="60" y="74" width="74" height="22" rx="6" fill="var(--slot)" />
        <rect x="66" y="80" width="34" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="66" y="88" width="52" height="4" rx="2" fill="var(--bar)" />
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

    <!-- Single accent badge: Remix sun-line -->
    <g :class="`${prefix}-cta`" :filter="`url(#${prefix}-shadow-sm)`">
      <circle cx="132" cy="95" r="11" fill="var(--accent)" />
      <path
        d="M12 18C8.68629 18 6 15.3137 6 12C6 8.68629 8.68629 6 12 6C15.3137 6 18 8.68629 18 12C18 15.3137 15.3137 18 12 18ZM12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16ZM11 1H13V4H11V1ZM11 20H13V23H11V20ZM3.51472 4.92893L4.92893 3.51472L7.05025 5.63604L5.63604 7.05025L3.51472 4.92893ZM16.9497 18.364L18.364 16.9497L20.4853 19.0711L19.0711 20.4853L16.9497 18.364ZM19.0711 3.51472L20.4853 4.92893L18.364 7.05025L16.9497 5.63604L19.0711 3.51472ZM5.63604 16.9497L7.05025 18.364L4.92893 20.4853L3.51472 19.0711L5.63604 16.9497ZM23 11V13H20V11H23ZM4 11V13H1V11H4Z"
        fill="var(--accent-fg)"
        transform="translate(126 89) scale(0.5)"
      />
    </g>
  </PreviewSvgFrame>
</template>
