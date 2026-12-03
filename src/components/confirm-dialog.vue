<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import {
  Modal,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from '@/components/prop-ui/modal'
import { Button } from '@/components/ui/button'

interface ConfirmDialogProps {
  isLoading?: boolean
  disabled?: boolean
  cancelButtonText?: string
  confirmButtonText?: string
  destructive?: boolean
}

const {
  isLoading = false,
  disabled = false,
  destructive = false,
  cancelButtonText,
  confirmButtonText,
} = defineProps<ConfirmDialogProps>()

const emits = defineEmits<{
  confirm: []
}>()

const { t } = useI18n()

const openModel = defineModel<boolean>('open', {
  default: false,
})

function handleConfirm() {
  emits('confirm')
  openModel.value = false
}
</script>

<template>
  <Modal v-model:open="openModel">
    <ModalContent>
      <ModalHeader class="text-start">
        <ModalTitle>
          <slot name="title" />
        </ModalTitle>
        <ModalDescription>
          <slot name="description" />
        </ModalDescription>
      </ModalHeader>

      <div v-if="$slots.default">
        <slot />
      </div>

      <ModalFooter>
        <ModalClose as-child>
          <Button variant="outline" :disabled="isLoading">
            {{ cancelButtonText ?? t('common.cancel') }}
          </Button>
        </ModalClose>

        <Button
          :variant="destructive ? 'destructive' : 'default'"
          :disabled="disabled || isLoading"
          @click="handleConfirm"
        >
          {{ confirmButtonText ?? t('common.continue') }}
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
</template>
