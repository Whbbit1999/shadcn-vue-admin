import { i18n } from '@/plugins/i18n'

interface ErrorPage {
  code: number
  subtitle: string
  error: string
}

type ErrorCode = '401' | '403' | '404' | '500' | '503'

const FALLBACK_ERROR_CODE: ErrorCode = '404'

const SUPPORTED_ERROR_CODES = new Set<ErrorCode>(['401', '403', '404', '500', '503'])

function isErrorCode(code: string): code is ErrorCode {
  return SUPPORTED_ERROR_CODES.has(code as ErrorCode)
}

export function resolveErrorPage(code: string): ErrorPage {
  const resolvedCode = isErrorCode(code) ? code : FALLBACK_ERROR_CODE

  return {
    code: Number(resolvedCode),
    subtitle: i18n.global.t(`errors.${resolvedCode}.subtitle`),
    error: i18n.global.t(`errors.${resolvedCode}.description`),
  }
}
