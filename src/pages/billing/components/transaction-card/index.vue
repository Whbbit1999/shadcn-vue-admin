<script setup lang="ts">
import { computed } from 'vue'

import FlickeringGrid from '@/components/inspira-ui/flickering-grid.vue'

import type { PayState } from '../billing-history/data/data'

import { statuses } from '../billing-history/data/data'
import CopyOrderId from '../copy-order-id.vue'

interface Props {
  cardNo: number
  orderId: string
  price: number
  currency: string
  invoiceNo: string
  state: PayState
  updatedAt: string
  description?: string
}
const props = defineProps<Props>()

const orderId = computed(() => props.orderId || '')
const cardNo = computed(() => `**${props.cardNo.toString().slice(2)}`)

const state = computed(() => props.state)
const currentState = computed(() => {
  return statuses.find(item => item.value === state.value)
})
</script>

<template>
  <div class="w-full font-mono rounded-lg shadow-sm bg-background">
    <header class="relative p-5">
      <h1 class="text-lg">
        {{ $t('billing.transaction.cardTitle', { cardNo }) }}
      </h1>
      <div v-if="orderId" class="flex items-center gap-2 mt-1">
        <CopyOrderId :order-id="orderId" />
      </div>

      <div class="mt-6 text-4xl">
        <span class="ml-1 text-stone-500">{{ currency }}</span>
        <span class="font-medium">{{ price }}</span>
      </div>
    </header>
    <div class="p-6 border-t ">
      <div class="">
        <h2 class="mb-2 text-xl font-extralight">
          {{ $t('billing.transaction.lastUpdate') }}
        </h2>
        <div class="text-xl">
          {{ updatedAt }}
        </div>
      </div>
      <div class="w-[1px] bg-stone-200" />
    </div>

    <main class="main relative border-t p-6 flex flex-col gap-8 bg-center">
      <FlickeringGrid
        class="absolute top-0 left-0 w-full h-full [mask-image:radial-gradient(450px_circle_at_center,white,transparent)]"
        :square-size="4"
        :grid-gap="2"
        color="#60A5FA"
      />
      <div class="step grid grid-cols-[50px_1fr]">
        <component :is="currentState?.icon" :style="{ color: currentState?.color }" class="size-8" />
        <div>
          <h2 class="text-xl">
            {{ currentState ? $t(currentState.labelKey) : '' }}
          </h2>
          <p>{{ updatedAt }}</p>
        </div>
      </div>
    </main>
    <div class="p-6 border-t">
      <div class="text-stone-500 ">
        <h2 class="mt-6 text-xl font-extralight">
          {{ $t('billing.transaction.notes') }}
        </h2>
        <p class="text-sm">
          {{ $t('billing.transaction.invoiceNo', { invoiceNo }) }}
        </p>
        <p class="text-sm">
          {{ description }}
        </p>
      </div>
    </div>
  </div>
</template>
