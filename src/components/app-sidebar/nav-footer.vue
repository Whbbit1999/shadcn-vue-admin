<script setup lang="ts">
import { ChevronsUpDownIcon } from '@lucide/vue'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar'
import UserMenu from '@/components/user-menu.vue'

import type { User } from './types'

const { user } = defineProps<
  { user: User }
>()

const { isMobile } = useSidebar()
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <UserMenu
        :user="user"
        :side="isMobile ? 'bottom' : 'right'"
        align="start"
        content-class="w-(--radix-dropdown-menu-trigger-width)"
      >
        <template #trigger>
          <SidebarMenuButton
            size="lg"
            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
          >
            <Avatar class="size-8 rounded-lg">
              <AvatarImage :src="user.avatar" :alt="user.name" />
              <AvatarFallback class="rounded-lg">
                CN
              </AvatarFallback>
            </Avatar>
            <div class="grid flex-1 text-sm leading-tight text-left">
              <span class="font-semibold truncate">{{ user.name }}</span>
              <span class="text-xs truncate">{{ user.email }}</span>
            </div>
            <ChevronsUpDownIcon class="ml-auto size-4" />
          </SidebarMenuButton>
        </template>
      </UserMenu>
    </SidebarMenuItem>
  </SidebarMenu>
</template>
