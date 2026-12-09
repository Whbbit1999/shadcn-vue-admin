<script setup lang="ts">
import PreviewSvgFrame from './preview-svg-frame.vue'

defineProps<{
  ariaLabel?: string
}>()
</script>

<template>
  <PreviewSvgFrame v-slot="{ prefix }" id-prefix="cp-color-dark" theme="dark" :aria-label="ariaLabel">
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

    <!-- Single accent badge: Remix moon-line -->
    <g :class="`${prefix}-cta`" :filter="`url(#${prefix}-shadow-sm)`">
      <circle cx="132" cy="95" r="11" fill="var(--accent)" />
      <path
        d="M10 7C10 10.866 13.134 14 17 14C18.9584 14 20.729 13.1957 21.9995 11.8995C22 11.933 22 11.9665 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C12.0335 2 12.067 2 12.1005 2.00049C10.8043 3.27098 10 5.04157 10 7ZM4 12C4 16.4183 7.58172 20 12 20C15.0583 20 17.7158 18.2839 19.062 15.7621C18.3945 15.9187 17.7035 16 17 16C12.0294 16 8 11.9706 8 7C8 6.29648 8.08133 5.60547 8.2379 4.938C5.71611 6.28423 4 8.9417 4 12Z"
        fill="var(--accent-fg)"
        transform="translate(126 89) scale(0.5)"
      />
    </g>
  </PreviewSvgFrame>
</template>
