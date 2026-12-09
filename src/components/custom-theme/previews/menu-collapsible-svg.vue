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
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-menu-collapsible" :theme="theme" :aria-label="ariaLabel">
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
        <rect x="23" y="24" width="50" height="12" rx="5" fill="var(--surface)" />
        <rect x="28" y="28" width="34" height="4" rx="2" fill="var(--bar)" />

        <!-- Wider sidebar for clear accordion tree -->
        <rect x="18" y="39" width="58" height="64" fill="var(--slot)" />
        <line x1="76" y1="39" x2="76" y2="103" stroke="var(--card-stroke)" stroke-width="1" />

        <!-- Right content area -->
        <rect x="84" y="46" width="30" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="84" y="56" width="50" height="16" rx="5" fill="var(--slot)" />
        <rect x="84" y="76" width="50" height="20" rx="5" fill="var(--slot)" />

        <!-- Expanded parent item -->
        <rect x="24" y="46" width="30" height="5" rx="2.5" fill="var(--bar-title)" />
        <!-- Remix arrow-down-s-line -->
        <path
          d="M12 13.1714L16.9497 8.22168L18.3639 9.63589L12 15.9999L5.63599 9.63589L7.0502 8.22168L12 13.1714Z"
          fill="var(--icon-sec)"
          transform="translate(62 44.5) scale(0.3333)"
        />

        <!-- Vertical tree connector line -->
        <line x1="28" y1="54" x2="28" y2="79" stroke="var(--bar-title)" stroke-width="1.5" stroke-linecap="round" />

        <!-- Indented child items -->
        <rect :class="`${prefix}-cta`" x="33" y="55" width="35" height="7" rx="3" fill="var(--accent)" />
        <rect x="33" y="65" width="28" height="4" rx="2" fill="var(--bar)" />
        <rect x="33" y="73" width="24" height="4" rx="2" fill="var(--bar)" />

        <!-- Collapsed sibling parent -->
        <rect x="24" y="85" width="26" height="5" rx="2.5" fill="var(--bar-title)" />
        <!-- Remix arrow-right-s-line -->
        <path
          d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z"
          fill="var(--icon)"
          transform="translate(62 83.5) scale(0.3333)"
        />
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
