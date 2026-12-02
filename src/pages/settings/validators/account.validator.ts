import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const accountValidator = z.object({
  name: z
    .string({
      error: () => i18n.global.t('settings.account.validation.nameRequired'),
    })
    .min(2, {
      error: () => i18n.global.t('settings.account.validation.nameMin'),
    })
    .max(30, {
      error: () => i18n.global.t('settings.account.validation.nameMax'),
    }),
  dob: z
    .iso
    .datetime()
    .optional()
    .refine(date => date !== undefined, { error: () => i18n.global.t('settings.account.validation.dobRequired') }),
  language: z
    .string()
    .min(1, { error: () => i18n.global.t('settings.account.validation.languageRequired') }),
})

export type AccountValidator = z.infer<typeof accountValidator>
