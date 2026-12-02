import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const profileValidator = z.object({
  username: z
    .string()
    .min(2, {
      error: () => i18n.global.t('settings.profile.validation.usernameMin'),
    })
    .max(30, {
      error: () => i18n.global.t('settings.profile.validation.usernameMax'),
    }),
  email: z
    .email({
      error: () => i18n.global.t('settings.profile.validation.emailRequired'),
    }),
  bio: z
    .string()
    .max(160, { error: () => i18n.global.t('settings.profile.validation.bioMax') })
    .min(4, { error: () => i18n.global.t('settings.profile.validation.bioMin') }),
  urls: z
    .array(
      z.object({
        value: z.url({ error: () => i18n.global.t('settings.profile.validation.urlInvalid') }),
      }),
    )
    .optional(),
})

export type ProfileValidator = z.infer<typeof profileValidator>
