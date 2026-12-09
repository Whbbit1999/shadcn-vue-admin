/** Text style classes for the variants `InlineCopyText` supports. */
export const inlineCopyTextVariants = {
  variant: {
    'body': 'text-foreground',
    'secondary': 'text-muted-foreground',
    'success': 'text-green-600 dark:text-green-400',
    'error': 'text-destructive',
    'mono': 'font-mono',
    'mono-secondary': 'font-mono text-muted-foreground',
  },
  size: {
    xs: 'text-xs/[inherit]',
    sm: 'text-sm/[inherit]',
    base: 'text-base/[inherit]',
    lg: 'text-lg/[inherit]',
  },
} as const

export type InlineCopyTextVariant = keyof typeof inlineCopyTextVariants.variant
export type InlineCopyTextSize = keyof typeof inlineCopyTextVariants.size

/** Phrasing elements accepted by `as` (rendered inside `<button>`). */
export type InlineCopyTextElement
  = | 'span'
    | 'code'
    | 'em'
    | 'strong'
    | 'small'
    | 'abbr'
    | 'time'

export interface InlineCopyTextLabels {
  /** Accessible name for the copy button. @default i18n `common.copy` */
  copyAction?: string
  /** Live-region message after copying succeeds. @default i18n `common.copied` */
  copied?: string
  /** Accessible name when the Clipboard API is unavailable. @default i18n `common.clipboardUnsupported` */
  unsupported?: string
}

export const INLINE_COPY_TEXT_VARIANT_DEFAULT: InlineCopyTextVariant = 'mono-secondary'
export const INLINE_COPY_TEXT_SIZE_DEFAULT: InlineCopyTextSize = 'base'

export function isMonospaceVariant(variant: InlineCopyTextVariant) {
  return variant === 'mono' || variant === 'mono-secondary'
}

export function resolveInlineCopyTextSize(
  variant: InlineCopyTextVariant,
  size: InlineCopyTextSize | undefined,
) {
  if (isMonospaceVariant(variant)) {
    if (size === 'xs')
      return inlineCopyTextVariants.size.xs
    return size === 'lg' ? inlineCopyTextVariants.size.base : inlineCopyTextVariants.size.sm
  }
  return inlineCopyTextVariants.size[size ?? INLINE_COPY_TEXT_SIZE_DEFAULT]
}
