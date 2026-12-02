import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

import { userRoleSchema } from '../data/schema'

export const userInviteValidator = z.object({
  email: z.email({ error: () => i18n.global.t('users.validation.emailInvalid') }),
  role: userRoleSchema,
  description: z.string().optional(),
})

export type UserInviteValidator = z.infer<typeof userInviteValidator>
