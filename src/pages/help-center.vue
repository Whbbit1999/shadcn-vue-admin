<script setup lang="ts">
import { BasicPage } from '@/components/global-layout'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

interface ISocialMediaAccount {
  title: string
  desc: string
  url: string
}

const socialMediaAccounts: ISocialMediaAccount[] = [
  { title: 'GitHub', desc: 'The source code of Shadcn Vue Admin is publicly available on GitHub.', url: 'https://github.com/Whbbit1999/shadcn-vue-admin' },
  { title: 'GitHub Discussions', desc: 'Join the community to ask questions, share your projects, and discuss ideas.', url: 'https://github.com/Whbbit1999/shadcn-vue-admin/discussions' },
  { title: 'Bilibili', desc: 'Watch video tutorials and project updates on Bilibili.', url: 'https://space.bilibili.com/104376935' },
]
</script>

<template>
  <BasicPage
    title="Help Center"
    description="Find documentation, community channels, and support resources."
  >
    <Alert>
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
        You can find answers to your questions in our help center.
      </AlertDescription>
    </Alert>

    <ul class="grid grid-cols-1 gap-4 mt-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="account in socialMediaAccounts" :key="account.title">
        <a :href="account.url || '#'" target="_blank" rel="noopener noreferrer" class="block p-4 border rounded-lg shadow-sm bg-background border-border">
          <h2 class="mb-2 text-lg font-bold">
            {{ account.title }}
          </h2>
          <p class="text-sm text-stone-500">
            {{ account.desc }}
          </p>
        </a>
      </li>
    </ul>
  </BasicPage>
</template>
