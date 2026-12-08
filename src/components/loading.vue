<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { computed, useId } from 'vue'
import { useI18n } from 'vue-i18n'

import { cn } from '@/lib/utils'

interface Props {
  fullscreen?: boolean
  backdrop?: boolean
  size?: 'sm' | 'md' | 'lg'
  text?: string
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  fullscreen: false,
  backdrop: true,
  size: 'md',
})

const { t } = useI18n()
const gradientId = `arc-grad-${useId()}`

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return {
        stage: 'size-14',
        core: 'size-8',
        icon: 'size-4',
      }
    case 'lg':
      return {
        stage: 'size-28',
        core: 'size-14',
        icon: 'size-7',
      }
    default:
      return {
        stage: 'size-22',
        core: 'size-11',
        icon: 'size-5.5',
      }
  }
})

const ariaLabel = computed(() => props.text || t('common.loading'))
</script>

<template>
  <div
    role="status"
    aria-live="polite"
    :aria-label="ariaLabel"
    :class="cn(
      'flex flex-col items-center justify-center gap-4 select-none',
      props.fullscreen && 'fixed inset-0 z-50',
      props.fullscreen && props.backdrop && 'bg-background/75 backdrop-blur-md',
      props.class,
    )"
  >
    <div :class="cn('loader-stage relative flex items-center justify-center text-primary', sizeClasses.stage)">
      <!-- Ambient radial glow -->
      <span class="loader-aura pointer-events-none absolute inset-0 rounded-full" aria-hidden="true" />

      <!-- Staggered sonar pulse rings -->
      <span class="loader-ripple pointer-events-none absolute inset-1 rounded-full" aria-hidden="true" />
      <span class="loader-ripple loader-ripple-delayed pointer-events-none absolute inset-1 rounded-full" aria-hidden="true" />

      <!-- Dual orbital rotating light arcs -->
      <svg
        class="loader-svg pointer-events-none absolute inset-0 size-full"
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient :id="gradientId" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0" />
            <stop offset="45%" stop-color="currentColor" stop-opacity="0.45" />
            <stop offset="100%" stop-color="currentColor" stop-opacity="1" />
          </linearGradient>
        </defs>

        <!-- Subtle outer track -->
        <circle
          cx="48"
          cy="48"
          r="40"
          stroke="currentColor"
          stroke-opacity="0.14"
          stroke-width="2.5"
        />

        <!-- Primary rotating light arc -->
        <circle
          class="loader-arc-primary"
          cx="48"
          cy="48"
          r="40"
          :stroke="`url(#${gradientId})`"
          stroke-width="3"
          stroke-linecap="round"
          stroke-dasharray="92 160"
        />

        <!-- Counter-rotating inner accent arc -->
        <circle
          class="loader-arc-secondary"
          cx="48"
          cy="48"
          r="32"
          stroke="currentColor"
          stroke-opacity="0.38"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-dasharray="34 168"
        />
      </svg>

      <!-- Centered glowing brand core -->
      <div
        :class="cn(
          'loader-core relative z-10 flex items-center justify-center rounded-full border border-primary/25 bg-background/95',
          sizeClasses.core,
        )"
      >
        <slot>
          <!-- Project Satellite Logo (matches public/logo.svg) -->
          <svg
            :class="cn('logo-satellite text-primary', sizeClasses.icon)"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M13 7 9 3 5 7l4 4" />
            <path d="m17 11 4 4-4 4-4-4" />
            <path d="m8 12 4 4 6-6-4-4Z" />
            <path d="m16 8 3-3" />
            <path class="logo-signal" d="M9 21a6 6 0 0 0-6-6" />
          </svg>
        </slot>
      </div>
    </div>

    <p
      v-if="props.text"
      class="text-sm font-medium tracking-wide text-muted-foreground"
    >
      {{ props.text }}
    </p>
  </div>
</template>

<style scoped>
.loader-aura {
  background: radial-gradient(
    circle,
    color-mix(in oklch, var(--primary) 26%, transparent) 0%,
    color-mix(in oklch, var(--primary) 8%, transparent) 48%,
    transparent 74%
  );
  animation: aura-pulse 2.2s ease-in-out infinite;
}

.loader-ripple {
  border: 1px solid color-mix(in oklch, var(--primary) 42%, transparent);
  opacity: 0;
  animation: ripple-expand 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
}

.loader-ripple-delayed {
  animation-delay: -1.2s;
}

.loader-arc-primary {
  transform-origin: 48px 48px;
  animation: arc-spin 1.35s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}

.loader-arc-secondary {
  transform-origin: 48px 48px;
  animation: arc-spin-reverse 2.4s linear infinite;
}

.loader-core {
  box-shadow:
    0 0 18px color-mix(in oklch, var(--primary) 26%, transparent),
    inset 0 0 10px color-mix(in oklch, var(--primary) 12%, transparent);
  animation: core-breathe 2.2s ease-in-out infinite;
}

.logo-satellite {
  animation: satellite-float 2.4s ease-in-out infinite;
}

.logo-signal {
  animation: signal-pulse 1.6s ease-in-out infinite;
}

@keyframes arc-spin {
  0% {
    transform: rotate(0deg);
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dashoffset: -36;
  }
  100% {
    transform: rotate(360deg);
    stroke-dashoffset: 0;
  }
}

@keyframes arc-spin-reverse {
  0% {
    transform: rotate(360deg);
  }
  100% {
    transform: rotate(0deg);
  }
}

@keyframes aura-pulse {
  0%,
  100% {
    transform: scale(0.9);
    opacity: 0.55;
  }
  50% {
    transform: scale(1.12);
    opacity: 1;
  }
}

@keyframes ripple-expand {
  0% {
    transform: scale(0.72);
    opacity: 0.65;
  }
  70% {
    opacity: 0.14;
  }
  100% {
    transform: scale(1.42);
    opacity: 0;
  }
}

@keyframes core-breathe {
  0%,
  100% {
    transform: scale(0.96);
  }
  50% {
    transform: scale(1.04);
  }
}

@keyframes satellite-float {
  0%,
  100% {
    transform: translateY(0.5px) rotate(-3deg);
  }
  50% {
    transform: translateY(-0.5px) rotate(3deg);
  }
}

@keyframes signal-pulse {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .loader-aura,
  .loader-ripple,
  .loader-arc-primary,
  .loader-arc-secondary,
  .loader-core,
  .logo-satellite,
  .logo-signal {
    animation: none;
  }

  .loader-ripple {
    opacity: 0.25;
  }
}
</style>
