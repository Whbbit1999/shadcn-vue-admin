import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const appearanceValidator = z.object({
  theme: z
    .enum(['light', 'dark'], {
      error: () => i18n.global.t('settings.appearance.validation.themeRequired'),
    }),
  font: z
    .enum(['inter', 'manrope', 'system'], {
      error: () => i18n.global.t('settings.appearance.validation.fontRequired'),
    }),
})

export type AppearanceValidator = z.infer<typeof appearanceValidator>
