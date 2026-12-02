<script setup lang="ts" generic="T extends RowData">
import type { RowData } from '@tanstack/vue-table'

import { RefreshCcwIcon, Settings2Icon } from '@lucide/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

import type { DataTableColumn, DataTableInstance } from './table'

interface DataTableViewOptionsProps {
  table: DataTableInstance<T>
}

const props = defineProps<DataTableViewOptionsProps>()
const { t, te } = useI18n()

const columns = computed(() => props.table.getAllColumns()
  .filter(
    column =>
      typeof column.accessorFn !== 'undefined' && column.getCanHide(),
  ))

function getColumnLabel(column: DataTableColumn<T>) {
  const meta = column.columnDef.meta as { label?: string | (() => string) } | undefined
  if (typeof meta?.label === 'function')
    return meta.label()
  if (typeof meta?.label === 'string')
    return te(meta.label) ? t(meta.label) : meta.label
  return column.id
}

function resetColumnVisible() {
  columns.value.forEach(column => column.toggleVisibility(true))
}
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button
        variant="outline"
        size="sm"
        class="hidden h-8 ml-auto lg:flex"
      >
        <Settings2Icon class="size-4 mr-2" />
        {{ t('table.columnsView') }}
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="w-[150px]">
      <DropdownMenuLabel>{{ t('table.toggleColumns') }}</DropdownMenuLabel>
      <DropdownMenuSeparator />

      <DropdownMenuCheckboxItem
        v-for="column in columns"
        :key="column.id"
        class="capitalize"
        :model-value="column.getIsVisible()"
        @update:model-value="(value:boolean) => column.toggleVisibility(!!value)"
      >
        {{ getColumnLabel(column) }}
      </DropdownMenuCheckboxItem>

      <DropdownMenuSeparator />
      <DropdownMenuItem
        class="capitalize"
        @click="resetColumnVisible"
      >
        <RefreshCcwIcon />
        {{ t('table.reset') }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
