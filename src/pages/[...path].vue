<script setup lang="ts">
import { computed } from 'vue'

import Error from '@/components/custom-error.vue'

import { resolveErrorPage } from './errors/data/error-pages'

const errorPage = computed(() => resolveErrorPage('404'))
</script>

<template>
  <div class="flex items-center justify-center h-screen">
    <Error
      :code="errorPage.code"
      :subtitle="errorPage.subtitle"
      :error="errorPage.error"
    />
  </div>
</template>

<route lang="yaml">
meta:
  layout: false
</route>
