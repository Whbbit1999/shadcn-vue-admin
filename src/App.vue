<script setup lang="ts">
import { h, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterView } from 'vue-router'
import { toast } from 'vue-sonner'
import { z } from 'zod'

import Loading from '@/components/loading.vue'
import { Toaster } from '@/components/ui/sonner'
import { useSystemTheme } from '@/composables/use-system-theme'
import { envError } from '@/utils/env'

const { t } = useI18n()

useSystemTheme()

onMounted(() => {
  if (envError) {
    const flattenError = z.flattenError(envError)
    toast.error(t('common.envError'), {
      description: h(
        'pre',
        { class: 'mt-2 rounded-md bg-slate-950 p-4 text-wrap' },
        h('code', { class: 'text-white' }, JSON.stringify(flattenError, null, 2)),
      ),
      duration: 10000,
    })
  }
})
</script>

<template>
  <Toaster />

  <Suspense>
    <RouterView v-slot="{ Component }">
      <component :is="Component" />
    </RouterView>

    <template #fallback>
      <Loading fullscreen />
    </template>
  </Suspense>
</template>
