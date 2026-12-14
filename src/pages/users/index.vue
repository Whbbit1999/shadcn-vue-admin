<script setup lang="ts">
import { LoaderIcon } from '@lucide/vue'
import { computed, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'

import type { DataTableToolbarFilter } from '@/components/data-table'

import { DataTable, DataTableToolbar } from '@/components/data-table'
import { BasicPage } from '@/components/global-layout'
import { Button } from '@/components/ui/button'

import { columns } from './components/columns'
import UserCreate from './components/user-create.vue'
import UserInvite from './components/user-invite.vue'
import { callTypes, userTypes } from './data/data'
import { users } from './data/users'

const { t } = useI18n()
const loading = shallowRef(false)

const filters = computed<DataTableToolbarFilter[]>(() => [
  {
    column: 'status',
    title: t('users.columns.status'),
    options: callTypes.map(item => ({ ...item, label: t(item.labelKey) })),
  },
  {
    column: 'role',
    title: t('users.columns.role'),
    options: userTypes.map(item => ({ ...item, label: t(item.labelKey) })),
  },
])

function mockLoading() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
</script>

<template>
  <BasicPage
    :title="t('users.title')"
    :description="t('users.description')"
    sticky
  >
    <template #actions>
      <UserInvite />
      <UserCreate />
      <Button variant="outline" :disabled="loading" @click="mockLoading">
        <LoaderIcon :class="{ 'animate-spin': loading }" />{{ t('users.mockLoading') }}
      </Button>
    </template>
    <DataTable :loading :data="users" :columns="columns">
      <template #toolbar="{ table }">
        <DataTableToolbar
          :table="table"
          :filters="filters"
          search-column="username"
          :search-placeholder="t('users.searchPlaceholder')"
        />
      </template>
    </DataTable>
  </BasicPage>
</template>
