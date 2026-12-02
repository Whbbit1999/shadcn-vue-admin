<script setup lang="ts">
import { h } from 'vue'
import { useI18n } from 'vue-i18n'
import { toast } from 'vue-sonner'

import { ModalClose, ModalDescription, ModalFooter, ModalHeader, ModalTitle } from '@/components/prop-ui/modal'
import { Button } from '@/components/ui/button'

import type { User } from '../data/schema'

const { user } = defineProps<{
  user: User
}>()

const emits = defineEmits<{
  close: []
}>()

const { t } = useI18n()

function handleRemove() {
  toast(t('users.deleteDialog.toastTitle'), {
    description: h('pre', { class: 'mt-2 w-[340px] rounded-md bg-slate-950 p-4' }, h('code', { class: 'text-white' }, JSON.stringify(user, null, 2))),
  })

  emits('close')
}
</script>

<template>
  <div>
    <ModalHeader>
      <ModalTitle>
        {{ t('users.deleteDialog.title', { username: user.username }) }}
      </ModalTitle>

      <ModalDescription>
        {{ t('users.deleteDialog.description', { id: user.id }) }}
      </ModalDescription>
    </ModalHeader>

    <ModalFooter>
      <ModalClose as-child>
        <Button variant="outline">
          {{ t('common.cancel') }}
        </Button>
      </ModalClose>

      <ModalClose as-child>
        <Button variant="destructive" @click="handleRemove">
          {{ t('common.delete') }}
        </Button>
      </ModalClose>
    </ModalFooter>
  </div>
</template>
