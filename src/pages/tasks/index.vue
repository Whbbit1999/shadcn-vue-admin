<script setup lang="ts">
import { Trash2Icon } from '@lucide/vue'
import { computed, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'

import type { DataTableToolbarFilter } from '@/components/data-table'

import { DataTable, DataTableBulkActions, DataTableToolbar } from '@/components/data-table'
import { BasicPage } from '@/components/global-layout'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

import { columns } from './components/columns'
import TaskCreate from './components/task-create.vue'
import TaskDeleteBatch from './components/task-delete-batch.vue'
import TaskImport from './components/task-import.vue'
import { priorities, statuses } from './data/data'
import tasks from './data/tasks.json'

const { t } = useI18n()
const taskDeleteBatchOpen = shallowRef(false)

const filters = computed<DataTableToolbarFilter[]>(() => [
  {
    column: 'status',
    title: t('tasks.columns.status'),
    options: statuses.map(status => ({ ...status, label: t(status.labelKey) })),
  },
  {
    column: 'priority',
    title: t('tasks.columns.priority'),
    options: priorities.map(priority => ({ ...priority, label: t(priority.labelKey) })),
  },
])
</script>

<template>
  <BasicPage
    :title="t('tasks.title')"
    :description="t('tasks.description')"
    sticky
  >
    <template #actions>
      <TaskImport />
      <TaskCreate />
    </template>
    <DataTable :data="tasks" :columns="columns">
      <template #toolbar="{ table }">
        <DataTableToolbar
          :table="table"
          :filters="filters"
          search-column="title"
          :search-placeholder="t('tasks.searchPlaceholder')"
        />
      </template>

      <template #bulk-actions="{ table }">
        <DataTableBulkActions :entity-name="t('tasks.entityName')" :table="table">
          <Tooltip>
            <TooltipTrigger as-child>
              <Button
                variant="destructive"
                size="icon"
                class="size-8"
                :aria-label="t('tasks.bulkDelete.ariaLabel')"
                :title="t('tasks.bulkDelete.ariaLabel')"
                @click="taskDeleteBatchOpen = true"
              >
                <Trash2Icon />
                <span class="sr-only">{{ t('tasks.bulkDelete.ariaLabel') }}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{{ t('tasks.bulkDelete.ariaLabel') }}</p>
            </TooltipContent>
          </Tooltip>

          <TaskDeleteBatch
            v-model:open="taskDeleteBatchOpen"
            :table="table"
          />
        </DataTableBulkActions>
      </template>
    </DataTable>
  </BasicPage>
</template>
