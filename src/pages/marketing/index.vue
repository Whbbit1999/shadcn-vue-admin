<script setup lang="ts">
import Evaluation from '@/components/marketing/evaluation.vue'
import Features from '@/components/marketing/features.vue'
import Hero from '@/components/marketing/hero.vue'
import Logos from '@/components/marketing/logos.vue'
import PricingPlans from '@/components/marketing/pricing-plans/index.vue'
import Setup from '@/components/marketing/setup.vue'
</script>

<template>
  <div>
    <section class="mt-18">
      <Hero />
    </section>

    <section class="mt-8">
      <Logos />
    </section>

    <section class="mt-18">
      <Features />
    </section>

    <section class="mt-18">
      <Evaluation />
    </section>
    <section class="mt-18">
      <PricingPlans />
    </section>

    <section class="mt-18">
      <Setup />
    </section>
  </div>
</template>

<route lang="yaml">
meta:
  layout: marketing
</route>
