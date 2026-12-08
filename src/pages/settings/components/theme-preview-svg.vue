<script setup lang="ts">
import { computed, useId } from 'vue'

export interface ThemePreviewSvgProps {
  theme?: 'light' | 'dark' | 'auto'
  ariaLabel?: string
}

const props = withDefaults(defineProps<ThemePreviewSvgProps>(), {
  theme: 'auto',
  ariaLabel: '',
})

const styleTag = 'style'
const rawId = useId()
const prefix = computed(() => `bm-${props.theme}-${rawId.replace(/[^\w-]/g, '')}`)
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
    animation: ${p}-pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) both;
  }
  @keyframes ${p}-pop {
    0% {
      opacity: 0;
      transform: scale(0.75);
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

    <!-- Object 1: Peeking back card -->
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

    <!-- Object 2: Miniature browser extension window -->
    <g :filter="`url(#${prefix}-shadow)`">
      <rect x="18" y="21" width="124" height="82" rx="11" fill="var(--surface)" />

      <g :clip-path="`url(#${prefix}-win-clip)`">
        <!-- 18px tab bar -->
        <rect x="18" y="21" width="124" height="18" fill="var(--tabbar)" />
        <line x1="18" y1="39" x2="142" y2="39" stroke="var(--card-stroke)" stroke-width="1" />

        <!-- Active tab (rx=5) -->
        <rect x="23" y="24" width="54" height="12" rx="5" fill="var(--surface)" />
        <!-- Remix folder-line icon -->
        <path
          d="M4 5V19H20V7H11.5858L9.58579 5H4ZM12.4142 5H21C21.5523 5 22 5.44772 22 6V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H10.4142L12.4142 5Z"
          fill="var(--icon)"
          transform="translate(27 26) scale(0.3333)"
        />
        <rect x="38" y="28" width="32" height="4" rx="2" fill="var(--bar)" />

        <!-- Inactive tab placeholder -->
        <rect x="84" y="28" width="22" height="4" rx="2" fill="var(--bar)" />

        <!-- Secondary action: Remix search-line icon -->
        <path
          d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"
          fill="var(--icon-sec)"
          transform="translate(128 26) scale(0.3333)"
        />

        <!-- Folder header row -->
        <path
          d="M4 5V19H20V7H11.5858L9.58579 5H4ZM12.4142 5H21C21.5523 5 22 5.44772 22 6V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V4C2 3.44772 2.44772 3 3 3H10.4142L12.4142 5Z"
          fill="var(--icon)"
          transform="translate(26 44.5) scale(0.3333)"
        />
        <rect x="37" y="46" width="34" height="5" rx="2.5" fill="var(--bar-title)" />

        <!-- Empty bookmark slots -->
        <rect x="26" y="56" width="32" height="22" rx="6" fill="var(--slot)" />
        <rect x="64" y="56" width="32" height="22" rx="6" fill="var(--slot)" />
        <!-- Remix bookmark-line icon in center slot -->
        <path
          d="M5 2H19C19.5523 2 20 2.44772 20 3V22.1433C20 22.4194 19.7761 22.6434 19.5 22.6434C19.4061 22.6434 19.314 22.6168 19.2344 22.5669L12 18.0313L4.76559 22.5669C4.53163 22.7136 4.22306 22.6428 4.07637 22.4088C4.02647 22.3292 4 22.2372 4 22.1433V3C4 2.44772 4.44772 2 5 2ZM18 4H6V19.4324L12 15.6707L18 19.4324V4Z"
          fill="var(--icon)"
          transform="translate(74 61) scale(0.5)"
        />
        <rect x="102" y="56" width="32" height="22" rx="6" fill="var(--slot)" />

        <!-- Empty state placeholder bars -->
        <rect x="56" y="84" width="48" height="5" rx="2.5" fill="var(--bar-title)" />
        <rect x="46" y="92" width="68" height="4" rx="2" fill="var(--bar)" />
      </g>

      <!-- Window outer 1px stroke -->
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

    <!-- Object 3: Single accent CTA button (add bookmark) -->
    <g :class="`${prefix}-cta`" :filter="`url(#${prefix}-shadow)`">
      <circle cx="132" cy="95" r="11" fill="var(--accent)" />
      <!-- Remix add-line icon -->
      <path
        d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z"
        fill="var(--accent-fg)"
        transform="translate(126 89) scale(0.5)"
      />
    </g>
  </svg>
</template>
