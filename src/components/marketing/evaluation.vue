<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import Marquee from '@/components/inspira-ui/marquee/index.vue'
import MarqueeReviewCard from '@/components/inspira-ui/marquee/review-card.vue'

const { t } = useI18n()

const reviews = computed(() => [
  {
    name: 'Jack',
    username: '@jack',
    body: t('marketing.evaluation.reviews.jack'),
    img: 'https://avatar.vercel.sh/jack',
  },
  {
    name: 'Jill',
    username: '@jill',
    body: t('marketing.evaluation.reviews.jill'),
    img: 'https://avatar.vercel.sh/jill',
  },
  {
    name: 'John',
    username: '@john',
    body: t('marketing.evaluation.reviews.john'),
    img: 'https://avatar.vercel.sh/john',
  },
  {
    name: 'Jane',
    username: '@jane',
    body: t('marketing.evaluation.reviews.jane'),
    img: 'https://avatar.vercel.sh/jane',
  },
  {
    name: 'Jenny',
    username: '@jenny',
    body: t('marketing.evaluation.reviews.jenny'),
    img: 'https://avatar.vercel.sh/jenny',
  },
  {
    name: 'James',
    username: '@james',
    body: t('marketing.evaluation.reviews.james'),
    img: 'https://avatar.vercel.sh/james',
  },
])

// Split reviews into two rows
const firstRow = computed(() => reviews.value.slice(0, reviews.value.length / 2))
const secondRow = computed(() => reviews.value.slice(reviews.value.length / 2))
</script>

<template>
  <h2 class="text-4xl font-black my-4 text-center">
    {{ t('marketing.evaluation.title') }}
  </h2>
  <h4 class="text-center mb-4">
    {{ t('marketing.evaluation.subtitle') }}
  </h4>
  <div
    class="relative flex w-full flex-col items-center justify-center overflow-hidden"
  >
    <Marquee pause-on-hover class="[--duration:50s]">
      <MarqueeReviewCard
        v-for="review in firstRow"
        :key="review.username"
        :img="review.img"
        :name="review.name"
        :username="review.username"
        :body="review.body"
      />
    </Marquee>

    <Marquee reverse pause-on-hover class="[--duration:50s]">
      <MarqueeReviewCard
        v-for="review in secondRow"
        :key="review.username"
        :img="review.img"
        :name="review.name"
        :username="review.username"
        :body="review.body"
      />
    </Marquee>

    <!-- Left Gradient -->
    <div
      class="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-(--ui-bg) dark:from-(--ui-bg)"
    />

    <!-- Right Gradient -->
    <div
      class="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-linear-to-l from-(--ui-bg) dark:from-(--ui-bg)"
    />
  </div>
</template>
