import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const signUpValidator = z.object({
  firstName: z.string().trim().min(1, { error: () => i18n.global.t('auth.signUp.validation.firstNameRequired') }),
  lastName: z.string().trim().min(1, { error: () => i18n.global.t('auth.signUp.validation.lastNameRequired') }),
  email: z.email({ error: () => i18n.global.t('auth.signUp.validation.emailInvalid') }),
  password: z.string().min(6, { error: () => i18n.global.t('auth.signUp.validation.passwordMin') }),
  confirmPassword: z.string().min(1, { error: () => i18n.global.t('auth.signUp.validation.confirmPasswordRequired') }),
}).refine(data => data.password === data.confirmPassword, {
  error: () => i18n.global.t('auth.signUp.validation.passwordsMismatch'),
  path: ['confirmPassword'],
})

export type SignUpValidator = z.infer<typeof signUpValidator>
