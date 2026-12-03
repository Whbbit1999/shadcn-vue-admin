<script setup lang="ts">
import { MenuIcon, SearchIcon } from '@lucide/vue'
import { useEventListener } from '@vueuse/core'
import { computed, shallowRef } from 'vue'

import { Modal, ModalContent, ModalDescription, ModalHeader, ModalTitle } from '@/components/prop-ui/modal'
import { Button } from '@/components/ui/button'
import { Command, CommandEmpty, CommandInput, CommandList, CommandSeparator } from '@/components/ui/command'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Kbd, KbdGroup } from '@/components/ui/kbd'

import CommandChangeTheme from './command-change-theme.vue'
import CommandToPage from './command-to-page.vue'

const open = shallowRef(false)

useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault()
    handleOpenChange()
  }
})

function handleOpenChange() {
  open.value = !open.value
}

const firstKey = computed(() => navigator?.userAgent.includes('Mac OS') ? '⌘' : 'Ctrl')
</script>

<template>
  <div>
    <div
      class="text-sm h-8 items-center justify-between text-muted-foreground border px-2 py-2 rounded-md md:min-w-45 cursor-pointer hidden md:flex"
      @click="handleOpenChange"
    >
      <div class="flex items-center gap-1">
        <SearchIcon class="size-4" />
        <span class="text-xs">{{ $t('homePage.searchKeyWords') }}</span>
      </div>
      <KbdGroup>
        <Kbd>{{ firstKey }}</Kbd>
        <Kbd>k</Kbd>
      </KbdGroup>
    </div>

    <Button variant="outline" size="icon" class="md:hidden" @click="handleOpenChange">
      <SearchIcon />
    </Button>

    <Modal v-model:open="open">
      <ModalContent class="overflow-hidden p-0 *:px-0">
        <ModalHeader class="sr-only">
          <ModalTitle>Command Palette</ModalTitle>
          <ModalDescription>Search for a command to run...</ModalDescription>
        </ModalHeader>
        <Command>
          <CommandInput :placeholder="$t('commandMenu.placeholder')" />
          <CommandList>
            <CommandEmpty>
              <Empty>
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <MenuIcon />
                  </EmptyMedia>
                  <EmptyTitle>{{ $t('commandMenu.noResults') }}</EmptyTitle>
                  <EmptyDescription>
                    {{ $t('commandMenu.noResultsDescription') }}
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            </CommandEmpty>

            <CommandToPage @click="handleOpenChange" />
            <CommandSeparator />
            <CommandChangeTheme @click="handleOpenChange" />
          </CommandList>
        </Command>
      </ModalContent>
    </Modal>
  </div>
</template>
