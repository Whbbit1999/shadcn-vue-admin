<script setup lang="ts">
import { BadgeCheckIcon, BellIcon, CreditCardIcon, LogOutIcon, SparklesIcon, UserRoundCogIcon } from '@lucide/vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import type { User } from '@/components/app-sidebar/types'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/composables/use-auth'
import { cn } from '@/lib/utils'

const {
  user,
  side = 'bottom',
  align = 'end',
  contentClass,
} = defineProps<{
  user: User
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
  contentClass?: string
}>()

const { logout } = useAuth()
const { t } = useI18n()
const router = useRouter()
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <slot name="trigger">
        <Button
          variant="outline"
          size="icon-sm"
          class="p-0.5"
          :aria-label="user.name"
          :title="user.name"
        >
          <Avatar class="size-full rounded-[4px]">
            <AvatarImage :src="user.avatar" :alt="user.name" />
            <AvatarFallback class="rounded-[4px] text-xs">
              CN
            </AvatarFallback>
          </Avatar>
        </Button>
      </slot>
    </DropdownMenuTrigger>
    <DropdownMenuContent
      :class="cn('min-w-56 rounded-lg', contentClass)"
      :side="side"
      :align="align"
      :side-offset="4"
    >
      <DropdownMenuLabel class="p-0 font-normal">
        <div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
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
        </div>
      </DropdownMenuLabel>

      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @click="router.push('/billing/')">
          <SparklesIcon />
          {{ t('sidebar.upgradeToPro') }}
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @click="router.push('/billing?type=billing')">
          <CreditCardIcon />
          {{ t('sidebar.billing') }}
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem @click="router.push('/settings/')">
          <UserRoundCogIcon />
          {{ t('sidebar.profile') }}
        </DropdownMenuItem>
        <DropdownMenuItem @click="router.push('/settings/account')">
          <BadgeCheckIcon />
          {{ t('sidebar.account') }}
        </DropdownMenuItem>
        <DropdownMenuItem @click="router.push('/settings/notifications')">
          <BellIcon />
          {{ t('sidebar.notifications') }}
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator />
      <DropdownMenuItem @click="logout">
        <LogOutIcon />
        {{ t('logout') }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
