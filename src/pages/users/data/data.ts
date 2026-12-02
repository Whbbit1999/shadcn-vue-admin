import { AwardIcon, BadgeDollarSignIcon, HandshakeIcon, ShieldIcon } from '@lucide/vue'

import type { UserRole, UserStatus } from './schema'

export const callTypes = [
  {
    labelKey: 'users.statuses.active',
    value: 'active' as UserStatus,
    style: 'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200',
  },
  {
    labelKey: 'users.statuses.inactive',
    value: 'inactive' as UserStatus,
    style: 'bg-neutral-300/40 border-neutral-300',
  },
  {
    labelKey: 'users.statuses.invited',
    value: 'invited' as UserStatus,
    style: 'bg-sky-200/40 text-sky-900 dark:text-sky-100 border-sky-300',
  },
  {
    labelKey: 'users.statuses.suspended',
    value: 'suspended' as UserStatus,
    style: 'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10',
  },
] as const

export const userTypes = [
  {
    labelKey: 'users.roles.superadmin',
    value: 'superadmin' as UserRole,
    icon: BadgeDollarSignIcon,
  },
  {
    labelKey: 'users.roles.admin',
    value: 'admin' as UserRole,
    icon: HandshakeIcon,
  },
  {
    labelKey: 'users.roles.manager',
    value: 'manager' as UserRole,
    icon: AwardIcon,
  },
  {
    labelKey: 'users.roles.cashier',
    value: 'cashier' as UserRole,
    icon: ShieldIcon,
  },
] as const
