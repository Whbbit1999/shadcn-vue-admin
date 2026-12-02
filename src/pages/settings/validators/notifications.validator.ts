import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const notificationsValidator = z.object({
  type: z
    .enum(['all', 'mentions', 'none'], {
      error: () => i18n.global.t('settings.notifications.validation.typeRequired'),
    }),
  mobile: z
    .boolean()
    .default(false)
    .optional(),
  communication_emails: z
    .boolean()
    .default(false)
    .optional(),
  social_emails: z
    .boolean()
    .default(false)
    .optional(),
  marketing_emails: z
    .boolean()
    .default(false)
    .optional(),
  security_emails: z
    .boolean(),
})

export type NotificationsValidator = z.infer<typeof notificationsValidator>
