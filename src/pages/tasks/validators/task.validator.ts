import z from 'zod'

import { i18n } from '@/plugins/i18n'

export const taskValidator = z.object({
  title: z
    .string()
    .min(2, { error: () => i18n.global.t('tasks.validation.titleMin') })
    .max(50, { error: () => i18n.global.t('tasks.validation.titleMax') }),
  status: z.string(),
  label: z.string(),
  priority: z.string(),
})

export type TaskValidator = z.infer<typeof taskValidator>
