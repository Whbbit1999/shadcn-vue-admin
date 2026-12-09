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
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-user-header" :theme="theme" :aria-label="ariaLabel">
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
        <rect x="28" y="28" width="28" height="4" rx="2" fill="var(--bar)" />

        <!-- Sidebar -->
        <rect x="18" y="39" width="42" height="64" fill="var(--slot)" />
        <line x1="60" y1="39" x2="60" y2="103" stroke="var(--card-stroke)" stroke-width="1" />
        <rect x="24" y="46" width="24" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="24" y="55" width="20" height="4" rx="2" fill="var(--bar)" />
        <rect x="24" y="63" width="26" height="4" rx="2" fill="var(--bar)" />
        <rect x="24" y="71" width="18" height="4" rx="2" fill="var(--bar)" />

        <!-- Main content -->
        <rect x="67" y="46" width="32" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="67" y="56" width="68" height="17" rx="5" fill="var(--slot)" />
        <rect x="67" y="77" width="68" height="19" rx="5" fill="var(--slot)" />

        <!-- User avatar anchored in top header -->
        <g :class="`${prefix}-cta`">
          <circle cx="131" cy="30" r="5.5" fill="var(--accent)" />
          <!-- Remix user-line -->
          <path
            d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
            fill="var(--accent-fg)"
            transform="translate(128 27) scale(0.25)"
          />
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

    <!-- Floating user dropdown card under header avatar -->
    <g :filter="`url(#${prefix}-shadow-sm)`">
      <rect
        x="104"
        y="38"
        width="34"
        height="24"
        rx="6"
        fill="var(--surface)"
        stroke="var(--card-stroke)"
        stroke-width="1"
      />
      <rect x="109" y="43" width="20" height="4" rx="2" fill="var(--bar-title)" />
      <rect x="109" y="50" width="24" height="3.5" rx="1.75" fill="var(--bar)" />
      <rect x="109" y="55.5" width="16" height="3.5" rx="1.75" fill="var(--bar)" />
    </g>
  </PreviewSvgFrame>
</template>
