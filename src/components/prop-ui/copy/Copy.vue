<script setup lang="ts">
import type { HTMLAttributes } from 'vue'

import { CopyCheckIcon, CopyIcon } from '@lucide/vue'
import { useClipboard } from '@vueuse/core'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import type { ButtonVariants } from '@/components/ui/button'

import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

interface Props {
  content: string
  size?: ButtonVariants['size']
  variant?: ButtonVariants['variant']
  class?: HTMLAttributes['class']
  copyTooltipText?: string
  copiedTooltipText?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'default',
  variant: 'outline',
})

const { t } = useI18n()
const source = computed(() => props.content)

const { copy, copied, isSupported } = useClipboard({ source })
</script>

<template>
  <span v-if="isSupported">
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger as-child>
          <Button
            :variant="props.variant"
            :size="size"
            :class="cn(props.class)"
            @click="copy(source)"
          >
            <CopyIcon v-if="!copied" />
            <CopyCheckIcon v-else />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p v-if="!copied">{{ props.copyTooltipText ?? t('common.copy') }}: {{ props.content }}</p>
          <p v-else>{{ props.copiedTooltipText ?? t('common.copied') }}: {{ props.content }}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  </span>
  <span v-else>{{ t('common.clipboardUnsupported') }}</span>
</template>
