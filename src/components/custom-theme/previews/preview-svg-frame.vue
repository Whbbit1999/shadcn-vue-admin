<script setup lang="ts">
import { computed, useId } from 'vue'

export interface PreviewSvgFrameProps {
  idPrefix?: string
  theme?: 'light' | 'dark' | 'auto'
  ariaLabel?: string
}

const props = withDefaults(defineProps<PreviewSvgFrameProps>(), {
  idPrefix: 'cp',
  theme: 'auto',
  ariaLabel: '',
})

const styleTag = 'style'
const rawId = useId()
const prefix = computed(() => `${props.idPrefix}-${rawId.replace(/[^\w-]/g, '')}`)
const svgId = computed(() => `${prefix.value}-svg`)

const svgStyle = computed(() => {
  const id = svgId.value
  const p = prefix.value
  return `
#${id} {
  --bg: #fafafa;
  --hatch: rgba(15, 23, 42, 0.05);
  --board-stroke: rgba(15, 23, 42, 0.07);
  --surface: #ffffff;
  --surface-back: #f3f3f4;
  --card-stroke: rgba(47, 42, 34, 0.08);
  --tabbar: #eef1f5;
  --slot: #f1f3f6;
  --bar: #e5e9ef;
  --bar-title: #cdd4de;
  --icon: #a3abb7;
  --icon-sec: #6b7280;
  --accent: #3462ad;
  --accent-fg: #ffffff;
  --shadow-color: rgb(47, 42, 34);
  --shadow-opacity: 0.13;
}
#${id}[data-theme="dark"] {
  --bg: #26262b;
  --hatch: rgba(255, 255, 255, 0.035);
  --board-stroke: rgba(255, 255, 255, 0.07);
  --surface: #323238;
  --surface-back: #2b2b31;
  --card-stroke: rgba(255, 255, 255, 0.08);
  --tabbar: #2a2a2f;
  --slot: #2a2a2f;
  --bar: #3f3f47;
  --bar-title: #52525b;
  --icon: #7d828c;
  --icon-sec: #7d828c;
  --accent: #7ea6ea;
  --accent-fg: #ffffff;
  --shadow-color: #000000;
  --shadow-opacity: 0.36;
}
@media (prefers-color-scheme: dark) {
  #${id}[data-theme="auto"] {
    --bg: #26262b;
    --hatch: rgba(255, 255, 255, 0.035);
    --board-stroke: rgba(255, 255, 255, 0.07);
    --surface: #323238;
    --surface-back: #2b2b31;
    --card-stroke: rgba(255, 255, 255, 0.08);
    --tabbar: #2a2a2f;
    --slot: #2a2a2f;
    --bar: #3f3f47;
    --bar-title: #52525b;
    --icon: #7d828c;
    --icon-sec: #7d828c;
    --accent: #7ea6ea;
    --accent-fg: #ffffff;
    --shadow-color: #000000;
    --shadow-opacity: 0.36;
  }
}
#${id} .${p}-flood {
  flood-color: var(--shadow-color);
  flood-opacity: var(--shadow-opacity);
}
#${id} .${p}-cta {
  transform-box: fill-box;
  transform-origin: center;
}
@media (prefers-reduced-motion: no-preference) {
  #${id} .${p}-cta {
    animation: ${p}-pop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  @keyframes ${p}-pop {
    0% {
      opacity: 0;
      transform: scale(0.8);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
}
`
})
</script>

<template>
  <svg
    :id="svgId"
    :data-theme="theme"
    viewBox="0 0 160 120"
    xmlns="http://www.w3.org/2000/svg"
    :role="ariaLabel ? 'img' : undefined"
    :aria-label="ariaLabel || undefined"
    :aria-hidden="ariaLabel ? undefined : 'true'"
  >
    <component :is="styleTag">
      {{ svgStyle }}
    </component>

    <defs>
      <pattern
        :id="`${prefix}-hatch`"
        width="7"
        height="7"
        patternUnits="userSpaceOnUse"
        patternTransform="rotate(45)"
      >
        <line x1="0" y1="0" x2="0" y2="7" stroke="var(--hatch)" stroke-width="1" />
      </pattern>

      <clipPath :id="`${prefix}-win-clip`">
        <rect x="18" y="21" width="124" height="82" rx="11" />
      </clipPath>

      <filter :id="`${prefix}-shadow`" x="-20%" y="-20%" width="140%" height="150%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4.5" result="blur" />
        <feOffset in="blur" dx="0" dy="5" result="offsetBlur" />
        <feFlood
          :class="`${prefix}-flood`"
          flood-color="rgb(47,42,34)"
          flood-opacity="0.13"
          result="flood"
        />
        <feComposite in="flood" in2="offsetBlur" operator="in" result="shadow" />
        <feMerge>
          <feMergeNode in="shadow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <filter :id="`${prefix}-shadow-sm`" x="-25%" y="-25%" width="150%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
        <feOffset in="blur" dx="0" dy="3" result="offsetBlur" />
        <feFlood
          :class="`${prefix}-flood`"
          flood-color="rgb(47,42,34)"
          flood-opacity="0.13"
          result="flood"
        />
        <feComposite in="flood" in2="offsetBlur" operator="in" result="shadow" />
        <feMerge>
          <feMergeNode in="shadow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>

      <slot name="defs" :prefix="prefix" />
    </defs>

    <!-- Canvas base board with 45deg hatch and inner stroke -->
    <rect x="0" y="0" width="160" height="120" rx="18" fill="var(--bg)" />
    <rect x="0" y="0" width="160" height="120" rx="18" :fill="`url(#${prefix}-hatch)`" />
    <rect
      x="0.5"
      y="0.5"
      width="159"
      height="119"
      rx="17.5"
      fill="none"
      stroke="var(--board-stroke)"
      stroke-width="1"
    />

    <slot :prefix="prefix" />
  </svg>
</template>
