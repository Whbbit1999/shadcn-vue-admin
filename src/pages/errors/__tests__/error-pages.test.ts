import { afterEach, describe, expect, it } from 'vitest'

import { DEFAULT_LOCALE, setAppLocale } from '@/plugins/i18n'

import { resolveErrorPage } from '../data/error-pages'

describe('resolveErrorPage', () => {
  afterEach(() => {
    setAppLocale(DEFAULT_LOCALE)
  })

  it.each([
    ['401', 'Unauthorized'],
    ['403', 'Forbidden'],
    ['404', 'Page Not Found'],
    ['500', 'Internal Server Error'],
    ['503', 'Service Unavailable'],
  ])('resolves supported error code %s', (code, subtitle) => {
    setAppLocale('en')
    expect(resolveErrorPage(code)).toMatchObject({
      code: Number(code),
      subtitle,
    })
  })

  it.each(['999', 'unexpected', ''])('falls back to 404 for unsupported code %j', (code) => {
    setAppLocale('en')
    expect(resolveErrorPage(code)).toMatchObject({
      code: 404,
      subtitle: 'Page Not Found',
    })
  })

  it('resolves localized error pages when switching to zh', () => {
    setAppLocale('zh')
    expect(resolveErrorPage('404')).toMatchObject({
      code: 404,
      subtitle: '页面未找到',
    })
  })
})
