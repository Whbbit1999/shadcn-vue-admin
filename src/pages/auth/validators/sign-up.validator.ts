import { z } from 'zod'

export const signUpValidator = z.object({
  firstName: z.string().trim().min(1, { error: 'First name is required.' }),
  lastName: z.string().trim().min(1, { error: 'Last name is required.' }),
  email: z.email({ error: 'Please enter a valid email address.' }),
  password: z.string().min(6, { error: 'Password must be at least 6 characters.' }),
  confirmPassword: z.string().min(1, { error: 'Please confirm your password.' }),
}).refine(data => data.password === data.confirmPassword, {
  error: 'Passwords do not match.',
  path: ['confirmPassword'],
})

export type SignUpValidator = z.infer<typeof signUpValidator>
