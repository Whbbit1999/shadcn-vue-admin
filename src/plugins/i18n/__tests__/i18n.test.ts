// @vitest-environment happy-dom

import dayjs from 'dayjs'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'

import { teamAddValidator } from '@/components/app-sidebar/validators/team.validator'
import { signUpValidator } from '@/pages/auth/validators/sign-up.validator'

import en from '../en.json'
import {
  appLocale,
  DEFAULT_LOCALE,
  getDayjsLocale,
  getHtmlLang,
  i18n,
  isSupportedLocale,
  resolveSupportedLocale,
  setAppLocale,
  validateAppLocale,
} from '../index'
import zh from '../zh.json'

function collectLeafEntries(
  obj: Record<string, unknown>,
  prefix = '',
): Array<[string, string]> {
  const entries: Array<[string, string]> = []

  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      entries.push(...collectLeafEntries(value as Record<string, unknown>, path))
    }
    else {
      entries.push([path, String(value ?? '')])
    }
  }

  return entries
}

function extractPlaceholders(value: string): string[] {
  return [...value.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort()
}

function collectSourceFiles(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry)
    const stats = statSync(fullPath)
    if (stats.isDirectory()) {
      if (entry === '__tests__' || entry === 'ui')
        continue
      files.push(...collectSourceFiles(fullPath))
    }
    else if (/\.(?:vue|ts)$/.test(entry)) {
      files.push(fullPath)
    }
  }
  return files
}

describe('i18n locale files', () => {
  const enEntries = collectLeafEntries(en)
  const zhEntries = collectLeafEntries(zh)
  const enMap = new Map(enEntries)
  const zhMap = new Map(zhEntries)

  it('keeps identical key sets between en.json and zh.json', () => {
    const missingInZh = [...enMap.keys()].filter(key => !zhMap.has(key))
    const missingInEn = [...zhMap.keys()].filter(key => !enMap.has(key))

    expect(missingInZh).toEqual([])
    expect(missingInEn).toEqual([])
  })

  it('has non-empty string values for every translation key', () => {
    const emptyEn = enEntries.filter(([, value]) => value.trim().length === 0).map(([key]) => key)
    const emptyZh = zhEntries.filter(([, value]) => value.trim().length === 0).map(([key]) => key)

    expect(emptyEn).toEqual([])
    expect(emptyZh).toEqual([])
  })

  it('keeps matching interpolation placeholders across locales', () => {
    const mismatched: string[] = []

    for (const [key, enVal] of enEntries) {
      const zhVal = zhMap.get(key) ?? ''
      const enPlaceholders = extractPlaceholders(enVal)
      const zhPlaceholders = extractPlaceholders(zhVal)

      if (enPlaceholders.join(',') !== zhPlaceholders.join(',')) {
        mismatched.push(`${key}: en=[${enPlaceholders.join(',')}] zh=[${zhPlaceholders.join(',')}]`)
      }
    }

    expect(mismatched).toEqual([])
  })

  it('defines every static i18n key referenced across src/', () => {
    const srcRoot = resolve(process.cwd(), 'src')
    const sourceFiles = collectSourceFiles(srcRoot)
    const missingKeys: string[] = []

    const patterns = [
      /(?:\$t|\bt)\(\s*'([\w.-]+)'\s*[,)]/g,
      /(?:labelKey|titleKey|descKey|descriptionKey):\s*'([\w.-]+)'/g,
      /(?:title|plan|desc):\s*'((?:nav|sidebar|apps)\.[\w.-]+)'/g,
    ]

    for (const file of sourceFiles) {
      const content = readFileSync(file, 'utf8')
      for (const pattern of patterns) {
        for (const match of content.matchAll(pattern)) {
          const key = match[1]
          if (!enMap.has(key) || !zhMap.has(key)) {
            missingKeys.push(`${key} (${file.replace(`${srcRoot}/`, '')})`)
          }
        }
      }
    }

    expect(missingKeys).toEqual([])
  })

  it('compiles every translation message in en and zh without vue-i18n syntax errors', () => {
    for (const locale of ['en', 'zh'] as const) {
      setAppLocale(locale)
      const entries = locale === 'en' ? enEntries : zhEntries

      for (const [key, rawValue] of entries) {
        const params = Object.fromEntries(
          extractPlaceholders(rawValue).map(name => [name, 'sample']),
        )
        const rendered = i18n.global.t(key as never, params)
        expect(rendered.length, `${locale}:${key}`).toBeGreaterThan(0)
      }
    }

    setAppLocale('en')
    expect(i18n.global.t('nav.error401')).toBe('401 | Unauthorized')
    expect(i18n.global.t('settings.profile.bioDescription')).toContain('@mention')

    setAppLocale('zh')
    expect(i18n.global.t('nav.error401')).toBe('401 | 未授权')
    expect(i18n.global.t('settings.profile.bioDescription')).toContain('@')

    setAppLocale(DEFAULT_LOCALE)
  })
})

describe('i18n locale runtime & side effects', () => {
  afterEach(() => {
    setAppLocale(DEFAULT_LOCALE)
  })

  it('validates and resolves supported locales', () => {
    expect(isSupportedLocale('en')).toBe(true)
    expect(isSupportedLocale('zh')).toBe(true)
    expect(isSupportedLocale('fr')).toBe(false)
    expect(resolveSupportedLocale('zh')).toBe('zh')
    expect(resolveSupportedLocale('invalid')).toBe(DEFAULT_LOCALE)
  })

  it('syncs vue-i18n, storage, dayjs, and html[lang] when switching locale', () => {
    setAppLocale('zh')

    expect(appLocale.value).toBe('zh')
    expect(i18n.global.locale.value).toBe('zh')
    expect(dayjs.locale()).toBe(getDayjsLocale('zh'))
    expect(document.documentElement.lang).toBe(getHtmlLang('zh'))
    expect(i18n.global.t('nav.dashboard')).toBe('仪表盘')

    setAppLocale('en')

    expect(appLocale.value).toBe('en')
    expect(i18n.global.locale.value).toBe('en')
    expect(dayjs.locale()).toBe(getDayjsLocale('en'))
    expect(document.documentElement.lang).toBe(getHtmlLang('en'))
    expect(i18n.global.t('nav.dashboard')).toBe('Dashboard')
  })

  it('repairs invalid persisted locale values via validateAppLocale', () => {
    appLocale.value = 'invalid' as any
    expect(validateAppLocale()).toBe(DEFAULT_LOCALE)
    expect(appLocale.value).toBe(DEFAULT_LOCALE)
  })

  it('evaluates zod validator error messages dynamically for the active locale', () => {
    setAppLocale('en')
    const enTeamResult = teamAddValidator.safeParse({ name: '', slug: '' })
    expect(enTeamResult.success).toBe(false)
    if (!enTeamResult.success) {
      expect(enTeamResult.error.issues[0]?.message).toBe('Team name is required.')
    }

    setAppLocale('zh')
    const zhTeamResult = teamAddValidator.safeParse({ name: '', slug: '' })
    expect(zhTeamResult.success).toBe(false)
    if (!zhTeamResult.success) {
      expect(zhTeamResult.error.issues[0]?.message).toBe('请输入团队名称。')
    }

    const zhSignUpResult = signUpValidator.safeParse({
      firstName: 'A',
      lastName: 'B',
      email: 'user@example.com',
      password: 'password123',
      confirmPassword: 'different',
    })
    expect(zhSignUpResult.success).toBe(false)
    if (!zhSignUpResult.success) {
      expect(zhSignUpResult.error.issues[0]?.message).toBe('两次输入的密码不一致。')
    }
  })
})
