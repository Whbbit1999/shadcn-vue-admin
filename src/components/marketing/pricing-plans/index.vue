<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import type { PricingTierId } from '@/constants/pricing-plans'

import { PricingTable } from '@/components/pricing-table'
import { buildMarketingPricingSections, buildMarketingPricingTiers } from '@/constants/pricing-plans'

const { t } = useI18n()
const router = useRouter()

function handleSelectTier(tierId: PricingTierId) {
  router.push({ path: '/billing', query: { plan: tierId } })
}

const tiers = computed(() => buildMarketingPricingTiers(t, handleSelectTier))
const sections = computed(() => buildMarketingPricingSections(t))
</script>

<template>
  <div id="pricing-plans">
    <h2 class="text-center font-black my-4 text-4xl">
      {{ $t('pricing.title') }}
    </h2>
    <h4 class="text-center text-xl text-muted-foreground">
      {{ $t('pricing.subtitle') }}
    </h4>
    <PricingTable
      :tiers="tiers"
      :sections="sections"
      :caption="t('pricing.table.caption')"
      class="mt-10 max-w-5xl mx-auto"
    />
  </div>
</template>
