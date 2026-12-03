// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  })
}

describe('useModal', () => {
  it('returns Dialog components and empty contentClass on desktop viewports', async () => {
    vi.resetModules()
    mockMatchMedia(true)

    const [{ useModal }, dialogModule] = await Promise.all([
      import('../use-modal'),
      import('@/components/ui/dialog'),
    ])
    const { isDesktop, Modal, contentClass } = useModal()

    expect(isDesktop.value).toBe(true)
    expect(contentClass.value).toBe('')
    expect(Modal.value).toEqual({
      Root: dialogModule.Dialog,
      Trigger: dialogModule.DialogTrigger,
      Content: dialogModule.DialogContent,
      Header: dialogModule.DialogHeader,
      Title: dialogModule.DialogTitle,
      Description: dialogModule.DialogDescription,
      Footer: dialogModule.DialogFooter,
      Close: dialogModule.DialogClose,
    })
  })

  it('returns Drawer components and drawer padding contentClass on mobile viewports', async () => {
    vi.resetModules()
    mockMatchMedia(false)

    const [{ useModal }, drawerModule] = await Promise.all([
      import('../use-modal'),
      import('@/components/ui/drawer'),
    ])
    const { isDesktop, Modal, contentClass } = useModal()

    expect(isDesktop.value).toBe(false)
    expect(contentClass.value).toBe('px-2 pb-8 *:px-4')
    expect(Modal.value).toEqual({
      Root: drawerModule.Drawer,
      Trigger: drawerModule.DrawerTrigger,
      Content: drawerModule.DrawerContent,
      Header: drawerModule.DrawerHeader,
      Title: drawerModule.DrawerTitle,
      Description: drawerModule.DrawerDescription,
      Footer: drawerModule.DrawerFooter,
      Close: drawerModule.DrawerClose,
    })
  })
})
