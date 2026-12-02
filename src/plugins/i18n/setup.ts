import type { App } from 'vue'

import { watch } from 'vue'

import { appLocale, i18n, setAppLocale, validateAppLocale } from '.'

export function setupI18n(app: App) {
  validateAppLocale()
  setAppLocale(appLocale.value)

  watch(appLocale, (nextLocale) => {
    setAppLocale(nextLocale)
  })

  app.use(i18n)
}
