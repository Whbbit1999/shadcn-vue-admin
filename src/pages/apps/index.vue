<script setup lang="ts">
import { BoxesIcon } from '@lucide/vue'
import { computed, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { toast } from 'vue-sonner'

import type { TSort } from '@/components/sort-select'

import { BasicPage } from '@/components/global-layout'
import { SortSelect } from '@/components/sort-select'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

import AppCard from './components/app-card.vue'
import initialApps from './data/apps'

type AppType = 'all' | 'connected' | 'notConnected'

const { t } = useI18n()

const apps = ref(initialApps.map(app => ({ ...app })))
const searchTerm = shallowRef('')
const appType = shallowRef<AppType>('all')

const appTypeOptions = computed<Array<{ value: AppType, label: string }>>(() => [
  { value: 'all', label: t('apps.filter.all') },
  { value: 'connected', label: t('apps.filter.connected') },
  { value: 'notConnected', label: t('apps.filter.notConnected') },
])

const selectedAppTypeLabel = computed(() => {
  return appTypeOptions.value.find(option => option.value === appType.value)?.label ?? t('apps.filter.all')
})

const sort = shallowRef<TSort>('asc')

const appList = computed(() => {
  const normalizedSearchTerm = searchTerm.value.trim().toLowerCase()

  return apps.value
    .filter((app) => {
      return !normalizedSearchTerm || app.name.toLowerCase().includes(normalizedSearchTerm)
    })
    .filter((app) => {
      if (appType.value === 'all')
        return true
      return appType.value === 'connected' ? app.connected : !app.connected
    })
    .sort((a, b) => {
      if (sort.value === 'asc')
        return a.name.localeCompare(b.name)
      return b.name.localeCompare(a.name)
    })
})

function handleToggleConnect(name: string) {
  const target = apps.value.find(app => app.name === name)
  if (!target)
    return

  target.connected = !target.connected
  toast.success(
    target.connected
      ? t('apps.toast.connected', { name: target.name })
      : t('apps.toast.disconnected', { name: target.name }),
  )
}
</script>

<template>
  <BasicPage
    :title="t('apps.title')"
    :description="t('apps.description')"
    sticky
  >
    <div class="flex items-end justify-between sm:items-center">
      <div class="flex flex-col gap-4 sm:flex-row">
        <Input
          v-model:model-value="searchTerm"
          :placeholder="t('apps.searchPlaceholder')"
          class="h-9 w-40 lg:w-[250px]"
        />

        <Select v-model:model-value="appType">
          <SelectTrigger class="w-36">
            <SelectValue>{{ selectedAppTypeLabel }}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem v-for="option in appTypeOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <SortSelect v-model:sort="sort" />
    </div>
    <div v-if="appList.length" class="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2 lg:grid-cols-3">
      <AppCard
        v-for="app in appList" :key="app.name"
        :app="app"
        @toggle-connect="handleToggleConnect"
      />
    </div>
    <Empty v-else class="border mt-4">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <BoxesIcon />
        </EmptyMedia>
        <EmptyTitle>{{ t('apps.empty.title') }}</EmptyTitle>
        <EmptyDescription>
          {{ t('apps.empty.description') }}
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  </BasicPage>
</template>

<route lang="yaml">
meta:
  auth: true
</route>
