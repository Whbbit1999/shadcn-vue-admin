import { defineStore } from 'pinia'
import { shallowRef } from 'vue'

import type { SidebarProps } from '@/components/ui/sidebar'

export type NavigationMode = 'collapsible' | 'vercel'
export type UserMenuPosition = 'header' | 'sidebar'

export const DEFAULT_USER_MENU_POSITION: UserMenuPosition = 'sidebar'

export function resolveUserMenuPosition(position: unknown): UserMenuPosition {
  return position === 'header' || position === 'sidebar'
    ? position
    : DEFAULT_USER_MENU_POSITION
}

/**
 * Sidebar configuration store
 * Manages user preferences for sidebar navigation mode
 */
export const useSidebarConfigStore = defineStore(
  'sidebar-config',
  () => {
    const navigationMode = shallowRef<NavigationMode>('collapsible')
    const asideVariant = shallowRef<NonNullable<SidebarProps['variant']>>('sidebar')
    const userMenuPosition = shallowRef<UserMenuPosition>(DEFAULT_USER_MENU_POSITION)

    function setAsideVariant(variant: NonNullable<SidebarProps['variant']>) {
      asideVariant.value = variant
    }

    function setNavigationMode(mode: NavigationMode) {
      navigationMode.value = mode
    }

    function setUserMenuPosition(position: UserMenuPosition) {
      userMenuPosition.value = resolveUserMenuPosition(position)
    }

    return {
      navigationMode,
      setNavigationMode,
      asideVariant,
      setAsideVariant,
      userMenuPosition,
      setUserMenuPosition,
    }
  },
  {
    persist: {
      storage: typeof localStorage !== 'undefined' ? localStorage : undefined,
      afterHydrate(ctx) {
        ctx.store.userMenuPosition = resolveUserMenuPosition(ctx.store.userMenuPosition)
      },
    },
  },
)
