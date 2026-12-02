<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { ModalDescription, ModalHeader, ModalTitle } from '@/components/prop-ui/modal'

import type { User } from '../data/schema'

import UserForm from './user-form.vue'

const props = defineProps<{
  user?: User
}>()
const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()

const user = computed(() => props.user)
const title = computed(() => user.value?.id ? t('users.resourceDialog.editTitle') : t('users.resourceDialog.newTitle'))
const description = computed(() =>
  user.value?.id
    ? t('users.resourceDialog.editDescription', { username: user.value.username })
    : t('users.resourceDialog.newDescription'),
)
</script>

<template>
  <div>
    <ModalHeader>
      <ModalTitle>
        {{ title }}
      </ModalTitle>
      <ModalDescription>
        {{ description }}
      </ModalDescription>
    </ModalHeader>

    <UserForm :user="user" @close="emit('close')" />
  </div>
</template>
