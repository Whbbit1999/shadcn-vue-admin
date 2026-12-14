<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useColorMode } from '@vueuse/core'

import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { SITE_CONFIG } from '@/config/site'

const mode = useColorMode()

const links = [
  {
    name: 'bluesky',
    icon: 'simple-icons:bluesky',
    url: 'https://bsky.app/profile/bitmc.bsky.social',
  },
  {
    name: 'github',
    icon: 'simple-icons:github',
    url: 'https://www.github.com/whbbit1999/shadcn-vue-admin',
  },
  {
    name: 'bilibili',
    icon: 'simple-icons:bilibili',
    url: 'https://space.bilibili.com/104376935',
  },
]
</script>

<template>
  <footer class="min-h-18 flex flex-wrap items-center justify-between gap-4 py-4">
    <Avatar>
      <AvatarImage :src="`${mode === 'dark' ? SITE_CONFIG.logo.dark : SITE_CONFIG.logo.light}`" alt="Logo" />
    </Avatar>

    <div class="text-sm text-muted-foreground">
      © 2025 Whbbit1999
    </div>

    <div class="flex items-center gap-2">
      <Button
        v-for="link in links"
        :key="link.name"
        variant="outline"
        size="icon-sm"
        as="a"
        :href="link.url"
        :aria-label="link.name"
        :title="link.name"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon :icon="link.icon" />
        <span class="sr-only">{{ link.name }}</span>
      </Button>
    </div>
  </footer>
</template>
