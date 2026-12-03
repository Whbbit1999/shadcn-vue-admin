<script setup lang="ts">
import type { Component } from 'vue'

import { ChevronsUpDownIcon, PlusIcon } from '@lucide/vue'
import { ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'

import { Modal, ModalContent } from '@/components/prop-ui/modal'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '@/components/ui/sidebar'

import type { Team } from './types'

const { teams } = defineProps<{
  teams: Team[]
}>()

const { t, te } = useI18n()
const { isMobile } = useSidebar()

function translatePlan(plan: string) {
  return te(plan) ? t(plan) : plan
}

const activeTeam = ref<Team>(teams[0])
function setActiveTeam(team: Team) {
  activeTeam.value = team
}

const isOpen = shallowRef(false)

const showComponent = shallowRef<Component | null>(null)
type TComponent = 'team-add'

const componentLoader: Record<TComponent, () => Promise<{ default: Component }>> = {
  'team-add': () => import('./nav-team-add.vue'),
}

async function handleSelect(command: TComponent) {
  try {
    const { default: component } = await componentLoader[command]()
    showComponent.value = component
    isOpen.value = true
  }
  catch (e) {
    console.error(`Failed to load component for "${command}"`, e)
  }
}
</script>

<template>
  <SidebarMenu>
    <SidebarMenuItem>
      <Modal v-model:open="isOpen">
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <SidebarMenuButton
              size="lg"
              class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div
                class="flex items-center justify-center rounded-lg aspect-square size-8 bg-sidebar-primary text-sidebar-primary-foreground"
              >
                <component :is="activeTeam.logo" class="size-4" />
              </div>
              <div class="grid flex-1 text-sm leading-tight text-left">
                <span class="font-semibold truncate">{{ activeTeam.name }}</span>
                <span class="text-xs truncate">{{ translatePlan(activeTeam.plan) }}</span>
              </div>
              <ChevronsUpDownIcon class="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            class="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            align="start"
            :side="isMobile ? 'bottom' : 'right'"
            :side-offset="4"
          >
            <DropdownMenuLabel class="text-xs text-muted-foreground">
              {{ t('sidebar.teams') }}
            </DropdownMenuLabel>
            <DropdownMenuItem
              v-for="(team, index) in teams"
              :key="team.name"
              class="gap-2 p-2"
              @click="setActiveTeam(team)"
            >
              <div class="flex items-center justify-center border rounded-sm size-6">
                <component :is="team.logo" class="size-4 shrink-0" />
              </div>
              {{ team.name }}
              <DropdownMenuShortcut>⌘{{ index + 1 }}</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />

            <DropdownMenuItem class="gap-2 p-2" @select.stop="handleSelect('team-add')">
              <div class="flex items-center justify-center border rounded-md size-6 bg-background">
                <PlusIcon class="size-4" />
              </div>
              <div class="font-medium text-muted-foreground">
                {{ t('sidebar.addTeam') }}
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ModalContent>
          <component :is="showComponent" @close="isOpen = false" />
        </ModalContent>
      </Modal>
    </SidebarMenuItem>
  </SidebarMenu>
</template>
