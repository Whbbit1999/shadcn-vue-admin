<script setup lang="ts">
import { BoxesIcon } from '@lucide/vue'
import { computed, ref, shallowRef } from 'vue'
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

const apps = ref(initialApps.map(app => ({ ...app })))
const searchTerm = shallowRef('')
const appType = shallowRef<AppType>('all')

const appTypeOptions: Array<{ value: AppType, label: string }> = [
  { value: 'all', label: 'All Apps' },
  { value: 'connected', label: 'Connected' },
  { value: 'notConnected', label: 'Not Connected' },
]

const selectedAppTypeLabel = computed(() => {
  return appTypeOptions.find(option => option.value === appType.value)?.label ?? 'All Apps'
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
  toast.success(target.connected ? `Connected to ${target.name}` : `Disconnected from ${target.name}`)
}
</script>

<template>
  <BasicPage
    title="Apps"
    description="Connect and manage third-party integrations for your workspace."
    sticky
  >
    <div class="flex items-end justify-between sm:items-center">
      <div class="flex flex-col gap-4 sm:flex-row">
        <Input
          v-model:model-value="searchTerm"
          placeholder="Filter apps..."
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
    <div v-if="appList.length" class="grid grid-cols-1 gap-4 mt-4 lg:grid-cols-3">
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
        <EmptyTitle>No matching apps found</EmptyTitle>
        <EmptyDescription>
          Try adjusting your search or filter criteria.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  </BasicPage>
</template>

<route lang="yaml">
meta:
  auth: true
</route>
