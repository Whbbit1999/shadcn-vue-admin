import { h } from 'vue'

import type { DataTableColumnDef } from '@/components/data-table'

import { DataTableColumnHeader } from '@/components/data-table'
import { Badge } from '@/components/ui/badge'
import { i18n } from '@/plugins/i18n'

import type { Billing } from './data/schema'

import CopyOrderId from '../copy-order-id.vue'
import DataTableRowActions from './data-table-row-actions.vue'
import { plans, statuses } from './data/data'

export const columns: DataTableColumnDef<Billing>[] = [

  {
    accessorKey: 'id',
    meta: { label: () => i18n.global.t('billing.history.columns.id') },
    header: ({ column }) => h(DataTableColumnHeader<Billing>, { column, title: i18n.global.t('billing.history.columns.id') }),
    cell: ({ row }) => h('div', { }, row.getValue('id')),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'amount',
    meta: { label: () => i18n.global.t('billing.history.columns.amount') },
    header: ({ column }) => h(DataTableColumnHeader<Billing>, { column, title: i18n.global.t('billing.history.columns.amount') }),
    cell: ({ row }) => h('div', { }, row.getValue('amount')),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'date',
    meta: { label: () => i18n.global.t('billing.history.columns.date') },
    header: ({ column }) => h(DataTableColumnHeader<Billing>, { column, title: i18n.global.t('billing.history.columns.date') }),
    cell: ({ row }) => h('div', { }, row.getValue('date')),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'plan',
    meta: { label: () => i18n.global.t('billing.history.columns.plan') },
    header: ({ column }) => h(DataTableColumnHeader<Billing>, { column, title: i18n.global.t('billing.history.columns.plan') }),
    cell: ({ row }) => {
      const value = row.getValue('plan') as string
      const plan = plans.find(item => item.value === value)
      return h('div', { }, plan ? i18n.global.t(plan.labelKey) : value)
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'status',
    meta: { label: () => i18n.global.t('billing.history.columns.status') },
    header: ({ column }) => h(DataTableColumnHeader<Billing>, { column, title: i18n.global.t('billing.history.columns.status') }),
    cell: ({ row }) => {
      const status = statuses.find(status => status.value === row.getValue('status'))
      if (!status)
        return h('div', { }, row.getValue('status'))

      const style = {
        color: status.color,
      }

      return h(Badge, {
        class: 'flex max-w-[100px] items-center',
        style,
        variant: 'secondary',
      }, () => [
        status.icon && h(status.icon, { class: 'mr-2 h-4 w-4 text-muted-foreground', style }),
        h('span', i18n.global.t(status.labelKey)),
      ])
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'orderId',
    meta: { label: () => i18n.global.t('billing.history.columns.orderId') },
    header: ({ column }) => h(DataTableColumnHeader<Billing>, { column, title: i18n.global.t('billing.history.columns.orderId') }),
    cell: ({ row }) => {
      const orderId = row.getValue<string | undefined>('orderId')
      return orderId
        ? h(CopyOrderId, { orderId })
        : h('div', i18n.global.t('common.notAvailable'))
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: 'actions',
    cell: ({ row }) => h(DataTableRowActions, { row }),
  },
]
