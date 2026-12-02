<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { toast } from 'vue-sonner'

import type { PricingTierId } from '@/constants/pricing-plans'

import { PricingPlans } from '@/components/pricing-plans'
import { buildBillingPricingPlans, DEFAULT_ACTIVE_PLAN_ID, PRICING_PLANS } from '@/constants/pricing-plans'

const { t } = useI18n()
const route = useRoute()

function resolveInitialPlan(): PricingTierId {
  const queryPlan = route.query.plan
  if (typeof queryPlan === 'string' && PRICING_PLANS.some(plan => plan.id === queryPlan))
    return queryPlan as PricingTierId

  return DEFAULT_ACTIVE_PLAN_ID
}

const activePlan = shallowRef<PricingTierId>(resolveInitialPlan())

function handleSelectPlan(tierId: PricingTierId, title: string) {
  if (activePlan.value === tierId)
    return

  activePlan.value = tierId
  toast.success(t('billing.switchedToPlan', { title }))
}

const plans = computed(() =>
  buildBillingPricingPlans(t, activePlan.value, handleSelectPlan),
)
</script>

<template>
  <PricingPlans :plans="plans" />
</template>
