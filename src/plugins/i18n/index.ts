import { useStorage } from '@vueuse/core'
import dayjs from 'dayjs'
import 'dayjs/locale/en'
import 'dayjs/locale/zh-cn'
import { createI18n } from 'vue-i18n'

import en from './en.json'
import zh from './zh.json'

export type Language = 'en' | 'zh'
export type MessageSchema = typeof en

export interface LocaleOption {
  value: Language
  label: string
  htmlLang: string
  dayjsLocale: string
  icon: string
}

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  {
    value: 'en',
    label: 'English',
    htmlLang: 'en',
    dayjsLocale: 'en',
    icon: 'flag:us-4x3',
  },
  {
    value: 'zh',
    label: '中文',
    htmlLang: 'zh-CN',
    dayjsLocale: 'zh-cn',
    icon: 'flag:cn-4x3',
  },
] as const

export const SUPPORTED_LOCALES = new Set<Language>(
  LOCALE_OPTIONS.map(option => option.value),
)

export const DEFAULT_LOCALE: Language = 'en'

export const appLocale = useStorage<Language>('app-locale', DEFAULT_LOCALE)

export function isSupportedLocale(locale: unknown): locale is Language {
  return typeof locale === 'string' && SUPPORTED_LOCALES.has(locale as Language)
}

export function resolveSupportedLocale(locale: unknown): Language {
  return isSupportedLocale(locale) ? locale : DEFAULT_LOCALE
}

export function validateAppLocale(): Language {
  const validLocale = resolveSupportedLocale(appLocale.value)
  if (appLocale.value !== validLocale) {
    appLocale.value = validLocale
  }
  return validLocale
}

export function getHtmlLang(locale: Language): string {
  return LOCALE_OPTIONS.find(option => option.value === locale)?.htmlLang ?? 'en'
}

export function getDayjsLocale(locale: Language): string {
  return LOCALE_OPTIONS.find(option => option.value === locale)?.dayjsLocale ?? 'en'
}

export function syncLocaleSideEffects(locale: Language) {
  dayjs.locale(getDayjsLocale(locale))

  if (typeof document !== 'undefined') {
    document.documentElement.lang = getHtmlLang(locale)
  }
}

export const i18n = createI18n<[MessageSchema], Language, false>({
  legacy: false,
  locale: resolveSupportedLocale(appLocale.value),
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    zh,
    en,
  },
})

export function setAppLocale(locale: unknown): Language {
  const nextLocale = resolveSupportedLocale(locale)

  if (appLocale.value !== nextLocale) {
    appLocale.value = nextLocale
  }

  if (i18n.global.locale.value !== nextLocale) {
    i18n.global.locale.value = nextLocale
  }

  syncLocaleSideEffects(nextLocale)
  return nextLocale
}
