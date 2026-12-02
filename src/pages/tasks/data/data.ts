import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon, CircleCheckIcon, CircleHelpIcon, CircleIcon, CirclePlusIcon, TimerOffIcon } from '@lucide/vue'

export const labels = [
  {
    value: 'bug',
    labelKey: 'tasks.labels.bug',
  },
  {
    value: 'feature',
    labelKey: 'tasks.labels.feature',
  },
  {
    value: 'documentation',
    labelKey: 'tasks.labels.documentation',
  },
] as const

export const statuses = [
  {
    value: 'backlog',
    labelKey: 'tasks.statuses.backlog',
    icon: CircleHelpIcon,
  },
  {
    value: 'todo',
    labelKey: 'tasks.statuses.todo',
    icon: CircleIcon,
  },
  {
    value: 'in progress',
    labelKey: 'tasks.statuses.inProgress',
    icon: TimerOffIcon,
  },
  {
    value: 'done',
    labelKey: 'tasks.statuses.done',
    icon: CircleCheckIcon,
  },
  {
    value: 'canceled',
    labelKey: 'tasks.statuses.canceled',
    icon: CirclePlusIcon,
  },
] as const

export const priorities = [
  {
    value: 'low',
    labelKey: 'tasks.priorities.low',
    icon: ArrowDownIcon,
  },
  {
    value: 'medium',
    labelKey: 'tasks.priorities.medium',
    icon: ArrowRightIcon,
  },
  {
    value: 'high',
    labelKey: 'tasks.priorities.high',
    icon: ArrowUpIcon,
  },
] as const
