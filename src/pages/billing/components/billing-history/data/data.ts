import { CircleDashedIcon, CircleSlashIcon, ClockAlertIcon, HandCoinsIcon } from '@lucide/vue'

export const plans = [
  { value: 'basic', labelKey: 'billing.plans.basic' },
  { value: 'Basic', labelKey: 'billing.plans.basic' },
  { value: 'Small Business', labelKey: 'billing.plans.smallBusiness' },
  { value: 'Enterprise', labelKey: 'billing.plans.enterprise' },
] as const

export const statuses = [
  { value: 'paid', labelKey: 'billing.statuses.paid', icon: HandCoinsIcon, color: 'green' },
  { value: 'unpaid', labelKey: 'billing.statuses.unpaid', icon: CircleDashedIcon, color: 'orange' },
  { value: 'overdue', labelKey: 'billing.statuses.overdue', icon: ClockAlertIcon, color: 'red' },
  { value: 'cancelled', labelKey: 'billing.statuses.cancelled', icon: CircleSlashIcon, color: 'gray' },
] as const

export type PayState = 'paid' | 'unpaid' | 'overdue' | 'cancelled'
