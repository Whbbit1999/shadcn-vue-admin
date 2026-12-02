<script setup lang="ts">
import { UserRoundPlusIcon } from '@lucide/vue'
import { shallowRef } from 'vue'

import { Modal, ModalContent, ModalTrigger } from '@/components/prop-ui/modal'
import { Button } from '@/components/ui/button'

import UserResource from './user-resource.vue'

const isOpen = shallowRef(false)
</script>

<template>
  <Modal v-model:open="isOpen">
    <ModalTrigger as-child>
      <Button>
        <UserRoundPlusIcon />
        {{ $t('users.createUser') }}
      </Button>
    </ModalTrigger>

    <ModalContent>
      <UserResource @close="isOpen = false" />
    </ModalContent>
  </Modal>
</template>
