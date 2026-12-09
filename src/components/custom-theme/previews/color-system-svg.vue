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
  <PreviewSvgFrame id-prefix="cp-color-system" :theme="theme" :aria-label="ariaLabel">
    <template #defs="{ prefix }">
      <clipPath :id="`${prefix}-left-half`">
        <rect x="18" y="21" width="62" height="82" />
      </clipPath>
      <clipPath :id="`${prefix}-right-half`">
        <rect x="80" y="21" width="62" height="82" />
      </clipPath>
    </template>

    <template #default="{ prefix }">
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

      <!-- Split miniature app window -->
      <g :filter="`url(#${prefix}-shadow)`">
        <rect x="18" y="21" width="124" height="82" rx="11" fill="#ffffff" />

        <g :clip-path="`url(#${prefix}-win-clip)`">
          <!-- Left half: Light UI -->
          <g :clip-path="`url(#${prefix}-left-half)`">
            <rect x="18" y="21" width="62" height="82" fill="#ffffff" />
            <rect x="18" y="21" width="62" height="18" fill="#eef1f5" />
            <line x1="18" y1="39" x2="80" y2="39" stroke="rgba(47,42,34,0.08)" stroke-width="1" />
            <rect x="23" y="24" width="44" height="12" rx="5" fill="#ffffff" />
            <rect x="28" y="28" width="28" height="4" rx="2" fill="#e5e9ef" />

            <rect x="18" y="39" width="32" height="64" fill="#f1f3f6" />
            <line x1="50" y1="39" x2="50" y2="103" stroke="rgba(47,42,34,0.08)" stroke-width="1" />
            <rect x="23" y="46" width="20" height="5" rx="2.5" fill="#cdd4de" />
            <rect x="23" y="56" width="17" height="4" rx="2" fill="#e5e9ef" />
            <rect x="23" y="64" width="19" height="4" rx="2" fill="#e5e9ef" />
            <rect x="23" y="72" width="14" height="4" rx="2" fill="#e5e9ef" />

            <rect x="57" y="46" width="38" height="22" rx="6" fill="#f1f3f6" />
            <rect x="63" y="52" width="20" height="5" rx="2.5" fill="#cdd4de" />
            <rect x="63" y="60" width="24" height="4" rx="2" fill="#e5e9ef" />

            <rect x="57" y="74" width="76" height="22" rx="6" fill="#f1f3f6" />
            <rect x="63" y="80" width="28" height="5" rx="2.5" fill="#cdd4de" />
            <rect x="63" y="88" width="44" height="4" rx="2" fill="#e5e9ef" />
          </g>

          <!-- Right half: Dark UI -->
          <g :clip-path="`url(#${prefix}-right-half)`">
            <rect x="80" y="21" width="62" height="82" fill="#323238" />
            <rect x="80" y="21" width="62" height="18" fill="#2a2a2f" />
            <line x1="80" y1="39" x2="142" y2="39" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
            <rect x="86" y="28" width="24" height="4" rx="2" fill="#3f3f47" />

            <rect x="57" y="46" width="38" height="22" rx="6" fill="#2a2a2f" />
            <rect x="100" y="46" width="34" height="22" rx="6" fill="#2a2a2f" />
            <rect x="106" y="52" width="16" height="5" rx="2.5" fill="#52525b" />
            <rect x="106" y="60" width="22" height="4" rx="2" fill="#3f3f47" />

            <rect x="57" y="74" width="77" height="22" rx="6" fill="#2a2a2f" />
            <rect x="63" y="80" width="38" height="5" rx="2.5" fill="#52525b" />
            <rect x="63" y="88" width="56" height="4" rx="2" fill="#3f3f47" />
          </g>

          <line x1="80" y1="21" x2="80" y2="103" stroke="var(--card-stroke)" stroke-width="1" />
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

      <!-- Single accent badge: Remix contrast-2-line -->
      <g :class="`${prefix}-cta`" :filter="`url(#${prefix}-shadow-sm)`">
        <circle cx="132" cy="95" r="11" fill="var(--accent)" />
        <path
          d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20V4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20Z"
          fill="var(--accent-fg)"
          transform="translate(126 89) scale(0.5)"
        />
      </g>
    </template>
  </PreviewSvgFrame>
</template>
