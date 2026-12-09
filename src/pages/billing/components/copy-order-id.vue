<script lang="ts" setup>
import { InlineCopyText } from '@/components/inline-copy-text'

defineProps<{
  orderId: string
}>()
</script>

<template>
  <InlineCopyText
    :value="orderId"
    :labels="{
      copyAction: $t('billing.transaction.orderIdCopyAction', { orderId }),
      copied: $t('billing.transaction.orderIdCopied'),
    }"
  />
</template>
