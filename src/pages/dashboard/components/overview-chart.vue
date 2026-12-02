<script setup lang="ts">
import { VisArea, VisAxis, VisLine, VisXYContainer } from '@unovis/vue'
import { computed, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'

import type { ChartConfig } from '@/components/ui/chart'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartCrosshair,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  componentToString,
} from '@/components/ui/chart'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import type { OverviewChartData } from './overview-chart.data'

import { chartConfig as baseChartConfig, chartData, overviewChartSvgDefs } from './overview-chart.data'

const { locale, t } = useI18n()

const dateLocale = computed(() => locale.value === 'zh' ? 'zh-CN' : 'en-US')

const localizedChartConfig = computed<ChartConfig>(() => ({
  mobile: {
    ...baseChartConfig.mobile,
    label: t('dashboard.chart.mobile'),
  },
  desktop: {
    ...baseChartConfig.desktop,
    label: t('dashboard.chart.desktop'),
  },
}))

const timeRange = shallowRef('90d')
const filterRange = computed(() => {
  return chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date('2024-06-30')
    let daysToSubtract = 90
    if (timeRange.value === '30d') {
      daysToSubtract = 30
    }
    else if (timeRange.value === '7d') {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })
})

function formatChartDate(d: number | Date) {
  return new Date(d).toLocaleDateString(dateLocale.value, {
    month: 'short',
    day: 'numeric',
  })
}

// Hoisted out of the template: vue-tsc (3.3.13) mis-emits `.value` for identifiers
// indexed inline inside template prop expressions.
const lineColor = (_d: OverviewChartData, i: number) => [baseChartConfig.mobile.color, baseChartConfig.desktop.color][i]
const crosshairColor = (_d: OverviewChartData, i: number) => [baseChartConfig.mobile.color, baseChartConfig.desktop.color][i % 2]
</script>

<template>
  <Card class="pt-0">
    <CardHeader class="flex items-center gap-2 space-y-0 border-b py-5 sm:flex-row">
      <div class="grid flex-1 gap-1">
        <CardTitle>{{ t('dashboard.chart.title') }}</CardTitle>
        <CardDescription>
          {{ t('dashboard.chart.description') }}
        </CardDescription>
      </div>
      <Select v-model="timeRange">
        <SelectTrigger
          class="hidden w-[160px] rounded-lg sm:ml-auto sm:flex"
          :aria-label="t('dashboard.chart.selectRange')"
        >
          <SelectValue :placeholder="t('dashboard.chart.last3Months')" />
        </SelectTrigger>
        <SelectContent class="rounded-xl">
          <SelectItem value="90d" class="rounded-lg">
            {{ t('dashboard.chart.last3Months') }}
          </SelectItem>
          <SelectItem value="30d" class="rounded-lg">
            {{ t('dashboard.chart.last30Days') }}
          </SelectItem>
          <SelectItem value="7d" class="rounded-lg">
            {{ t('dashboard.chart.last7Days') }}
          </SelectItem>
        </SelectContent>
      </Select>
    </CardHeader>
    <CardContent class="px-2 pt-4 sm:px-6 sm:pt-6 pb-4">
      <ChartContainer :key="locale" :config="localizedChartConfig" class="aspect-auto h-[250px] w-full" :cursor="false">
        <VisXYContainer
          :data="filterRange"
          :svg-defs="overviewChartSvgDefs"
          :margin="{ left: -40 }"
          :y-domain="[0, 1200]"
        >
          <VisArea
            :x="(d: OverviewChartData) => d.date"
            :y="[(d: OverviewChartData) => d.mobile, (d: OverviewChartData) => d.desktop]"
            :color="(_d: OverviewChartData, i: number) => ['url(#fillMobile)', 'url(#fillDesktop)'][i]"
            :opacity="0.6"
          />
          <VisLine
            :x="(d: OverviewChartData) => d.date"
            :y="[(d: OverviewChartData) => d.mobile, (d: OverviewChartData) => d.mobile + d.desktop]"
            :color="lineColor"
            :line-width="1"
          />
          <VisAxis
            type="x"
            :x="(d: OverviewChartData) => d.date"
            :tick-line="false"
            :domain-line="false"
            :grid-line="false"
            :num-ticks="6"
            :tick-format="(d: number, _index: number) => formatChartDate(d)"
          />
          <VisAxis
            type="y"
            :num-ticks="3"
            :tick-line="false"
            :domain-line="false"
          />
          <ChartTooltip />
          <ChartCrosshair
            :template="componentToString(localizedChartConfig, ChartTooltipContent, {
              labelFormatter: (d) => formatChartDate(d),
            })"
            :color="crosshairColor"
          />
        </VisXYContainer>

        <ChartLegendContent />
      </ChartContainer>
    </CardContent>
  </Card>
</template>
