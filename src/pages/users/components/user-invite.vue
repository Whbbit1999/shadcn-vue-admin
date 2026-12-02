<script setup lang="ts">
import { MailPlusIcon } from '@lucide/vue'
import { shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'

import { Modal, ModalClose, ModalContent, ModalDescription, ModalFooter, ModalHeader, ModalTitle, ModalTrigger, useModal } from '@/components/prop-ui/modal'
import { Button } from '@/components/ui/button'

import UserInviteForm from './user-invite-form.vue'

const { t } = useI18n()
const { isDesktop } = useModal()
const isOpen = shallowRef(false)
</script>

<template>
  <Modal v-model:open="isOpen">
    <ModalTrigger as-child>
      <Button variant="outline">
        <MailPlusIcon />
        {{ t('users.inviteDialog.trigger') }}
      </Button>
    </ModalTrigger>

    <ModalContent>
      <ModalHeader>
        <ModalTitle as-child>
          <div class="flex items-center gap-2">
            <MailPlusIcon />
            <span>{{ t('users.inviteDialog.title') }}</span>
          </div>
        </ModalTitle>
        <ModalDescription>
          {{ t('users.inviteDialog.description') }}
        </ModalDescription>
      </ModalHeader>

      <UserInviteForm @close="isOpen = false" />

      <ModalFooter v-if="!isDesktop" class="pt-2">
        <ModalClose as-child>
          <Button variant="outline">
            {{ t('common.cancel') }}
          </Button>
        </ModalClose>
      </ModalFooter>
    </ModalContent>
  </Modal>
</template>
