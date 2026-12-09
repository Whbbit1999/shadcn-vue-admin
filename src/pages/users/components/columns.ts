import { h } from 'vue'

import type { DataTableColumnDef } from '@/components/data-table'

import { createSelectColumn, DataTableColumnHeader } from '@/components/data-table'
import { InlineCopyText } from '@/components/inline-copy-text'
import Badge from '@/components/ui/badge/Badge.vue'
import { i18n } from '@/plugins/i18n'

import type { User } from '../data/schema'

import { callTypes, userTypes } from '../data/data'
import DataTableRowActions from './data-table-row-actions.vue'

export const columns: DataTableColumnDef<User>[] = [
  createSelectColumn<User>(),
  {
    accessorKey: 'username',
    meta: { label: () => i18n.global.t('users.columns.username') },
    header: ({ column }) => h(DataTableColumnHeader<User>, { column, title: i18n.global.t('users.columns.username') }),
    cell: ({ row }) => h('div', { }, row.getValue('username')),
    enableSorting: false,
    enableHiding: false,
    enableResizing: true,
  },

  {
    accessorKey: 'email',
    meta: { label: () => i18n.global.t('users.columns.email') },
    header: ({ column }) => h(DataTableColumnHeader<User>, { column, title: i18n.global.t('users.columns.email') }),
    cell: ({ row }) => {
      const email = row.getValue('email') as string | undefined
      return email
        ? h(InlineCopyText, {
            value: email,
            variant: 'body',
            size: 'sm',
            labels: {
              copyAction: i18n.global.t('users.columns.emailCopyAction', { email }),
              copied: i18n.global.t('users.columns.emailCopied'),
            },
          })
        : null
    },
    enableSorting: false,
    enableResizing: true,
  },

  {
    accessorKey: 'phoneNumber',
    meta: { label: () => i18n.global.t('users.columns.phoneNumber') },
    header: ({ column }) => h(DataTableColumnHeader<User>, { column, title: i18n.global.t('users.columns.phoneNumber') }),
    cell: ({ row }) => h('div', { }, row.getValue('phoneNumber')),
    enableSorting: false,
    enableResizing: true,
  },

  {
    accessorKey: 'status',
    meta: { label: () => i18n.global.t('users.columns.status') },
    header: ({ column }) => h(DataTableColumnHeader<User>, { column, title: i18n.global.t('users.columns.status') }),

    cell: ({ row }) => {
      const callType = callTypes.find(callType => callType.value === row.getValue('status'))

      if (!callType)
        return null

      return h(Badge, { class: `${callType.style || ''}`, variant: 'outline' }, () => i18n.global.t(callType.labelKey))
    },
    filterFn: 'arrHas',
    enableResizing: true,
  },

  {
    accessorKey: 'role',
    meta: { label: () => i18n.global.t('users.columns.role') },
    header: ({ column }) => h(DataTableColumnHeader<User>, { column, title: i18n.global.t('users.columns.role') }),
    cell: ({ row }) => {
      const userType = userTypes.find(
        item => item.value === row.getValue('role'),
      )

      if (!userType)
        return null

      return h('div', { class: 'flex items-center' }, [
        userType.icon && h(userType.icon, { class: 'mr-2 h-4 w-4 text-muted-foreground' }),
        h('span', {}, i18n.global.t(userType.labelKey)),
      ])
    },
    enableSorting: false,
    enableResizing: true,
    filterFn: 'arrHas',
  },

  {
    id: 'actions',
    cell: ({ row }) => h(DataTableRowActions, { row }),
  },
]
