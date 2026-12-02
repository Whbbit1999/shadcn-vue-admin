<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { ModalDescription, ModalHeader, ModalTitle } from '@/components/prop-ui/modal'

import type { Task } from '../data/schema'

import TaskForm from './task-form.vue'

const props = defineProps<{
  task: Task | null
}>()
const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()

const task = computed(() => props.task)
const title = computed(() => task.value?.id ? t('tasks.resourceDialog.editTitle') : t('tasks.resourceDialog.newTitle'))
const description = computed(() =>
  task.value?.id
    ? t('tasks.resourceDialog.editDescription', { id: task.value.id })
    : t('tasks.resourceDialog.newDescription'),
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
    <TaskForm class="mt-2" :task="task" @close="emit('close')" />
  </div>
</template>
