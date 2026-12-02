import type { PricingPlanProps } from '@/components/pricing-plan'
import type { PricingTableFeatureValue, PricingTableSection, PricingTableTier } from '@/components/pricing-table'

export type PricingTierId = 'free' | 'pro' | 'enterprise'
export type PricingTablePlanTier = PricingTableTier & { id: PricingTierId }

export interface PricingPlanConfig {
  id: PricingTierId
  price: number
  discount?: number
  recommended?: boolean
}

type LocalizedFeatureValue
  = | boolean
    | string
    | { key: string }

export interface PricingFeatureRowConfig {
  id: string
  labelKey: string
  tiers: Record<PricingTierId, LocalizedFeatureValue>
}

export interface PricingFeatureSectionConfig {
  id: string
  titleKey: string
  features: PricingFeatureRowConfig[]
}

export const DEFAULT_ACTIVE_PLAN_ID: PricingTierId = 'free'

export const PRICING_PLANS: PricingPlanConfig[] = [
  {
    id: 'free',
    price: 0,
  },
  {
    id: 'pro',
    price: 49.99,
    discount: 19.99,
    recommended: true,
  },
  {
    id: 'enterprise',
    price: 499.99,
    discount: 199.99,
  },
]

export const PRICING_FEATURE_SECTIONS: PricingFeatureSectionConfig[] = [
  {
    id: 'usage',
    titleKey: 'pricing.table.sections.usage',
    features: [
      {
        id: 'members',
        labelKey: 'pricing.features.members',
        tiers: {
          free: { key: 'pricing.values.upTo3' },
          pro: { key: 'pricing.values.upTo10' },
          enterprise: { key: 'pricing.values.unlimited' },
        },
      },
      {
        id: 'storage',
        labelKey: 'pricing.features.storage',
        tiers: {
          free: '1 GB',
          pro: '10 GB',
          enterprise: { key: 'pricing.values.unlimited' },
        },
      },
      {
        id: 'components',
        labelKey: 'pricing.features.components',
        tiers: {
          free: '100+',
          pro: '200+',
          enterprise: '200+',
        },
      },
    ],
  },
  {
    id: 'support',
    titleKey: 'pricing.table.sections.support',
    features: [
      {
        id: 'updates',
        labelKey: 'pricing.features.updates',
        tiers: {
          free: true,
          pro: true,
          enterprise: true,
        },
      },
      {
        id: 'docs',
        labelKey: 'pricing.features.docs',
        tiers: {
          free: false,
          pro: true,
          enterprise: true,
        },
      },
      {
        id: 'dedicated-support',
        labelKey: 'pricing.features.dedicatedSupport',
        tiers: {
          free: false,
          pro: false,
          enterprise: true,
        },
      },
    ],
  },
]

type Translator = (key: string) => string

export function formatPricingAmount(amount: number, currency: string): string {
  return `${currency}${amount}`
}

function resolveFeatureValue(value: LocalizedFeatureValue, t: Translator): PricingTableFeatureValue {
  if (typeof value === 'object')
    return t(value.key)

  return value
}

export function getPlanFeatureList(tierId: PricingTierId, t: Translator): string[] {
  const separator = t('pricing.featureSeparator')
  const items: string[] = []

  for (const section of PRICING_FEATURE_SECTIONS) {
    for (const feature of section.features) {
      const resolved = resolveFeatureValue(feature.tiers[tierId], t)
      if (resolved === false)
        continue

      const label = t(feature.labelKey)
      if (resolved === true) {
        items.push(label)
      }
      else {
        items.push(`${label}${separator}${resolved}`)
      }
    }
  }

  return items
}

export function buildBillingPricingPlans(
  t: Translator,
  activePlanId: PricingTierId,
  onSelect: (tierId: PricingTierId, title: string) => void,
): PricingPlanProps[] {
  const currency = t('pricing.currency')
  const billingPeriod = t('pricing.billingPeriod')

  return PRICING_PLANS.map((plan) => {
    const title = t(`pricing.tiers.${plan.id}.title`)
    const isActive = activePlanId === plan.id

    return {
      title,
      description: t(`pricing.tiers.${plan.id}.description`),
      price: formatPricingAmount(plan.price, currency),
      discount: plan.discount !== undefined ? formatPricingAmount(plan.discount, currency) : undefined,
      billingPeriod,
      features: getPlanFeatureList(plan.id, t),
      highlight: isActive,
      badge: isActive ? t('pricing.badges.current') : (plan.recommended ? t('pricing.badges.popular') : undefined),
      button: {
        label: isActive ? t('pricing.actions.currentPlan') : t('pricing.actions.switchPlan'),
        variant: isActive ? 'secondary' : 'default',
        disabled: isActive,
        onClick: () => onSelect(plan.id, title),
      },
    }
  })
}

export function buildMarketingPricingTiers(
  t: Translator,
  onSelect: (tierId: PricingTierId) => void,
): PricingTablePlanTier[] {
  const currency = t('pricing.currency')
  const billingPeriod = t('pricing.billingPeriod')

  return PRICING_PLANS.map(plan => ({
    id: plan.id,
    title: t(`pricing.tiers.${plan.id}.title`),
    description: t(`pricing.tiers.${plan.id}.description`),
    badge: plan.recommended ? t('pricing.badges.popular') : undefined,
    highlight: plan.recommended,
    price: formatPricingAmount(plan.price, currency),
    discount: plan.discount !== undefined ? formatPricingAmount(plan.discount, currency) : undefined,
    billingPeriod,
    button: {
      label: t('pricing.actions.getStarted'),
      variant: plan.recommended ? 'default' : 'outline',
      onClick: () => onSelect(plan.id),
    },
  }))
}

export function buildMarketingPricingSections(t: Translator): PricingTableSection<PricingTablePlanTier>[] {
  return PRICING_FEATURE_SECTIONS.map(section => ({
    id: section.id,
    title: t(section.titleKey),
    features: section.features.map(feature => ({
      id: feature.id,
      title: t(feature.labelKey),
      tiers: {
        free: resolveFeatureValue(feature.tiers.free, t),
        pro: resolveFeatureValue(feature.tiers.pro, t),
        enterprise: resolveFeatureValue(feature.tiers.enterprise, t),
      },
    })),
  }))
}
