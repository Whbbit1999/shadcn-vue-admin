import { z } from 'zod'

import { i18n } from '@/plugins/i18n'

export const displayValidator = z.object({
  items: z
    .array(z.string())
    .refine(value => value.some(item => item), {
      error: () => i18n.global.t('settings.display.validation.itemsRequired'),
    }),
})

export type DisplayValidator = z.infer<typeof displayValidator>
