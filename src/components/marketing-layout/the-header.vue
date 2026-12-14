<script setup lang="ts">
import { useColorMode } from '@vueuse/core'
import { RouterLink } from 'vue-router'

import LanguageChange from '@/components/language-change.vue'
import SignInButton from '@/components/sign-in-button.vue'
import SignUpButton from '@/components/sign-up-button.vue'
import ToggleTheme from '@/components/toggle-theme.vue'
import { Avatar, AvatarImage } from '@/components/ui/avatar'
import { SITE_CONFIG } from '@/config/site'

const mode = useColorMode()
</script>

<template>
  <header class="h-14 flex items-center sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
    <RouterLink to="/" class="flex items-center gap-2">
      <Avatar>
        <AvatarImage :src="`${mode === 'dark' ? SITE_CONFIG.logo.dark : SITE_CONFIG.logo.light}`" alt="Logo" />
      </Avatar>
      <span class="text-base font-bold">Shadcn Vue Admin</span>
    </RouterLink>

    <div class="flex-1" />

    <div class="mr-2 flex items-center gap-2">
      <SignInButton size="sm" />
      <SignUpButton size="sm" class="hidden sm:inline-flex" />
    </div>

    <div class="flex items-center gap-2">
      <LanguageChange />
      <ToggleTheme />
    </div>
  </header>
</template>
