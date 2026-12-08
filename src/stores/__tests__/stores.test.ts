// @vitest-environment happy-dom

import { createPinia, setActivePinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { beforeEach, describe, expect, it } from 'vitest'
import { createApp } from 'vue'

import { useAuthStore } from '../auth'
import { resolveUserMenuPosition, useSidebarConfigStore } from '../sidebar-config'
import { useThemeStore } from '../theme'

describe('stores', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('updates auth state', () => {
    const authStore = useAuthStore()

    expect(authStore.isLogin).toBe(false)

    authStore.isLogin = true

    expect(authStore.isLogin).toBe(true)
  })

  it('updates theme preferences', () => {
    const themeStore = useThemeStore()

    themeStore.setTheme('blue')
    themeStore.setRadius(0.75)
    themeStore.setContentLayout('full')

    expect(themeStore.theme).toBe('blue')
    expect(themeStore.radius).toBe(0.75)
    expect(themeStore.contentLayout).toBe('full')
  })

  it.each(['sidebar', 'inset', 'floating'] as const)('updates aside variant to %s independently of navigation mode', (variant) => {
    const sidebarConfigStore = useSidebarConfigStore()

    expect(sidebarConfigStore.asideVariant).toBe('sidebar')
    sidebarConfigStore.setNavigationMode('vercel')
    sidebarConfigStore.setAsideVariant(variant)

    expect(sidebarConfigStore.asideVariant).toBe(variant)
    expect(sidebarConfigStore.navigationMode).toBe('vercel')
  })

  it('updates sidebar navigation mode', () => {
    const sidebarConfigStore = useSidebarConfigStore()

    expect(sidebarConfigStore.navigationMode).toBe('collapsible')

    sidebarConfigStore.setNavigationMode('vercel')

    expect(sidebarConfigStore.navigationMode).toBe('vercel')
  })

  it.each(['sidebar', 'header'] as const)('updates user menu position to %s', (position) => {
    const sidebarConfigStore = useSidebarConfigStore()

    expect(sidebarConfigStore.userMenuPosition).toBe('sidebar')

    sidebarConfigStore.setUserMenuPosition(position)

    expect(sidebarConfigStore.userMenuPosition).toBe(position)
  })

  it.each([null, undefined, '', 'invalid', 123])('resolves invalid user menu position %o to sidebar', (invalid) => {
    expect(resolveUserMenuPosition(invalid)).toBe('sidebar')
  })

  it.each([
    ['{"userMenuPosition":null}', 'sidebar'],
    ['{"userMenuPosition":"invalid"}', 'sidebar'],
    ['{"userMenuPosition":"header"}', 'header'],
  ])('hydrates persisted sidebar config %s as %s', (persisted, expected) => {
    localStorage.setItem('sidebar-config', persisted)

    const pinia = createPinia()
    pinia.use(piniaPluginPersistedstate)
    createApp({}).use(pinia)
    setActivePinia(pinia)

    const sidebarConfigStore = useSidebarConfigStore()

    expect(sidebarConfigStore.userMenuPosition).toBe(expected)
  })
})
