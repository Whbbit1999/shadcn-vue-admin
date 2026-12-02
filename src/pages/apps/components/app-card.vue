<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import type { IApp } from '../type'

defineProps<{ app: IApp }>()

const emits = defineEmits<{
  toggleConnect: [name: string]
}>()

const { t, te } = useI18n()
</script>

<template>
  <Card class="relative">
    <CardHeader>
      <div class="flex items-center justify-between">
        <div
          class="flex items-center justify-center p-2 rounded-lg size-10 bg-muted"
        >
          <component :is="app.logo" />
        </div>
        <Button
          :variant="app.connected ? 'secondary' : 'outline'"
          size="sm"
          @click="emits('toggleConnect', app.name)"
        >
          {{ app.connected ? t('apps.actions.connected') : t('apps.actions.connect') }}
        </Button>
      </div>
    </CardHeader>
    <CardContent>
      <CardTitle>
        {{ app.name }}
      </CardTitle>
      <CardDescription class="mt-2">
        {{ te(app.desc) ? t(app.desc) : app.desc }}
      </CardDescription>
    </CardContent>
  </Card>
</template>
