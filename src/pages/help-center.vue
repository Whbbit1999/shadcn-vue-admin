<script setup lang="ts">
import { useI18n } from 'vue-i18n'

import { BasicPage } from '@/components/global-layout'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface ISocialMediaAccount {
  titleKey: string
  descKey: string
  url: string
}

const { t } = useI18n()

const socialMediaAccounts: ISocialMediaAccount[] = [
  { titleKey: 'helpCenter.channels.github.title', descKey: 'helpCenter.channels.github.description', url: 'https://github.com/Whbbit1999/shadcn-vue-admin' },
  { titleKey: 'helpCenter.channels.discussions.title', descKey: 'helpCenter.channels.discussions.description', url: 'https://github.com/Whbbit1999/shadcn-vue-admin/discussions' },
  { titleKey: 'helpCenter.channels.bilibili.title', descKey: 'helpCenter.channels.bilibili.description', url: 'https://space.bilibili.com/104376935' },
]
</script>

<template>
  <BasicPage
    :title="t('helpCenter.title')"
    :description="t('helpCenter.description')"
  >
    <Alert>
      <AlertTitle>{{ t('helpCenter.alertTitle') }}</AlertTitle>
      <AlertDescription>
        {{ t('helpCenter.alertDescription') }}
      </AlertDescription>
    </Alert>

    <ul class="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="account in socialMediaAccounts" :key="account.titleKey">
        <a
          :href="account.url || '#'"
          target="_blank"
          rel="noopener noreferrer"
          class="block h-full p-4 border rounded-lg shadow-sm bg-background border-border transition-colors hover:bg-accent/50 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h2 class="mb-2 text-lg font-bold">
            {{ t(account.titleKey) }}
          </h2>
          <p class="text-sm text-muted-foreground">
            {{ t(account.descKey) }}
          </p>
        </a>
      </li>
    </ul>
  </BasicPage>
</template>
