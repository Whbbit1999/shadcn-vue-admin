import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const teamAddValidator = z.object({
  name: z
    .string()
    .min(1, { error: () => i18n.global.t('sidebar.addTeamDialog.validation.nameRequired') })
    .max(50, { error: () => i18n.global.t('sidebar.addTeamDialog.validation.nameMax') }),
  slug: z
    .string()
    .min(1, { error: () => i18n.global.t('sidebar.addTeamDialog.validation.slugRequired') })
    .max(50, { error: () => i18n.global.t('sidebar.addTeamDialog.validation.slugMax') }),
  logo: z
    .string()
    .optional(),
})

export type TeamAddValidator = z.infer<typeof teamAddValidator>
