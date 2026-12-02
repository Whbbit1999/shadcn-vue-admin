import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

import { userRoleSchema, userStatusSchema } from '../data/schema'

export const userValidator = z.object({
  id: z.string().optional(),
  firstName: z.string().min(1, { error: () => i18n.global.t('users.validation.firstNameRequired') }),
  lastName: z.string().min(1, { error: () => i18n.global.t('users.validation.lastNameRequired') }),
  username: z.string().min(1, { error: () => i18n.global.t('users.validation.usernameRequired') }),
  email: z.email({ error: () => i18n.global.t('users.validation.emailInvalid') }).min(1, { error: () => i18n.global.t('users.validation.emailRequired') }),
  phoneNumber: z.string().min(1, { error: () => i18n.global.t('users.validation.phoneNumberRequired') }),
  status: userStatusSchema,
  role: userRoleSchema,
})

export type UserValidator = z.infer<typeof userValidator>
