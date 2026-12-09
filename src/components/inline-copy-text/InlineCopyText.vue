<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { CheckIcon, CopyIcon } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'
import { computed } from 'vue'

import { cn } from '@/lib/utils'
import { i18n } from '@/plugins/i18n'

import type {
  InlineCopyTextElement,
  InlineCopyTextLabels,
  InlineCopyTextSize,
  InlineCopyTextVariant,
} from './variants'

import {
  INLINE_COPY_TEXT_VARIANT_DEFAULT,
  inlineCopyTextVariants,
  isMonospaceVariant,
  resolveInlineCopyTextSize,
} from './variants'

interface Props {
  value: string
  labels?: InlineCopyTextLabels
  /** @default "mono-secondary" */
  variant?: InlineCopyTextVariant
  /** Text size. For monospace variants, defaults to `sm` (`lg` maps to `base`; `xs` stays `xs`). */
  size?: InlineCopyTextSize
  /** Applies medium font weight (ignored for monospace variants). */
  bold?: boolean
  /** @default true */
  truncate?: boolean
  /** @default "span" */
  as?: InlineCopyTextElement
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  labels: () => ({}),
  variant: INLINE_COPY_TEXT_VARIANT_DEFAULT,
  truncate: true,
  as: 'span',
})

const emit = defineEmits<{ copy: [] }>()

const { copy, copied, isSupported } = useClipboard({ source: () => props.value })

const copiedLabel = computed(() => props.labels?.copied ?? i18n.global.t('common.copied'))

const buttonLabel = computed(() => {
  if (!isSupported.value) {
    const unsupported = props.labels?.unsupported ?? i18n.global.t('common.clipboardUnsupported')
    return props.value ? `${unsupported}: ${props.value}` : unsupported
  }
  const base = props.labels?.copyAction ?? i18n.global.t('common.copy')
  if (!props.value || base.includes(props.value))
    return base
  return `${base} ${props.value}`
})

async function handleClick() {
  if (!isSupported.value)
    return
  try {
    await copy()
    if (copied.value)
      emit('copy')
  }
  catch {
    // Clipboard write failed.
  }
}

const rootClass = computed(() =>
  cn(
    'group/inline-copy inline-flex min-w-0 max-w-full cursor-pointer items-center gap-1 rounded-xs border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60',
    props.class,
  ),
)

const textClass = computed(() =>
  cn(
    'text-foreground',
    inlineCopyTextVariants.variant[props.variant],
    resolveInlineCopyTextSize(props.variant, props.size),
    !isMonospaceVariant(props.variant) && props.bold ? 'font-medium' : '',
    props.truncate && 'min-w-0 truncate',
    props.variant === 'mono-secondary'
      ? 'group-hover/inline-copy:text-foreground group-focus-visible/inline-copy:text-foreground'
      : undefined,
  ),
)
</script>

<template>
  <button
    type="button"
    data-slot="inline-copy-text"
    :disabled="!isSupported"
    :class="rootClass"
    :aria-label="buttonLabel"
    @click="handleClick"
  >
    <component :is="as" :class="textClass">
      <slot>{{ value }}</slot>
    </component>
    <CheckIcon v-if="copied" :size="14" class="shrink-0" aria-hidden="true" />
    <CopyIcon
      v-else-if="isSupported"
      :size="14"
      class="shrink-0 opacity-0 transition-opacity motion-reduce:transition-none [@media(hover:none)]:opacity-100 group-hover/inline-copy:opacity-100 group-focus-visible/inline-copy:opacity-100"
      aria-hidden="true"
    />
    <span class="sr-only" aria-live="polite">{{ copied ? copiedLabel : '' }}</span>
  </button>
</template>
