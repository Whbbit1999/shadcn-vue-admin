// @vitest-environment happy-dom
import type { Component } from 'vue'

import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { RADIUS, THEME_PRIMARY_COLORS } from '@/constants/themes'

import AsideFloatingSvg from '../previews/aside-floating-svg.vue'
import AsideInsetSvg from '../previews/aside-inset-svg.vue'
import AsideSidebarSvg from '../previews/aside-sidebar-svg.vue'
import ColorDarkSvg from '../previews/color-dark-svg.vue'
import ColorLightSvg from '../previews/color-light-svg.vue'
import ColorSystemSvg from '../previews/color-system-svg.vue'
import LayoutCenteredSvg from '../previews/layout-centered-svg.vue'
import LayoutFullSvg from '../previews/layout-full-svg.vue'
import MenuCollapsibleSvg from '../previews/menu-collapsible-svg.vue'
import MenuVercelSvg from '../previews/menu-vercel-svg.vue'
import ThemeColorSvg from '../previews/theme-color-svg.vue'
import ThemeRadiusSvg from '../previews/theme-radius-svg.vue'
import UserHeaderSvg from '../previews/user-header-svg.vue'
import UserSidebarSvg from '../previews/user-sidebar-svg.vue'

const ALL_PREVIEWS: Array<[string, Component]> = [
  ['color-light', ColorLightSvg],
  ['color-dark', ColorDarkSvg],
  ['color-system', ColorSystemSvg],
  ['layout-full', LayoutFullSvg],
  ['layout-centered', LayoutCenteredSvg],
  ['aside-sidebar', AsideSidebarSvg],
  ['aside-inset', AsideInsetSvg],
  ['aside-floating', AsideFloatingSvg],
  ['menu-collapsible', MenuCollapsibleSvg],
  ['menu-vercel', MenuVercelSvg],
  ['user-sidebar', UserSidebarSvg],
  ['user-header', UserHeaderSvg],
]

describe('customize preview SVGs', () => {
  it.each(ALL_PREVIEWS)('renders %s with compliant inline SVG structure', (_name, Comp) => {
    const wrapper = mount(Comp)

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    expect(svg.attributes('viewBox')).toBe('0 0 160 120')
    expect(svg.attributes('id')).toBeTruthy()
    expect(svg.attributes('aria-hidden')).toBe('true')

    // No external resources, <image>, <use>, or feDropShadow
    expect(wrapper.find('image').exists()).toBe(false)
    expect(wrapper.find('use').exists()).toBe(false)
    expect(wrapper.html().toLowerCase()).not.toContain('fedropshadow')

    // Composite filter primitives present
    expect(wrapper.find('feGaussianBlur').exists()).toBe(true)
    expect(wrapper.find('feOffset').exists()).toBe(true)
    expect(wrapper.find('feFlood').exists()).toBe(true)
    expect(wrapper.find('feComposite').exists()).toBe(true)
    expect(wrapper.find('feMerge').exists()).toBe(true)

    // Scoped <style> with light, dark, auto, and reduced-motion animation
    const style = wrapper.find('style').text()
    const svgId = svg.attributes('id')!
    expect(style).toContain(`#${svgId}`)
    expect(style).toContain(`#${svgId}[data-theme="dark"]`)
    expect(style).toContain('@media (prefers-color-scheme: dark)')
    expect(style).toContain('transform-box: fill-box')
    expect(style).toContain('@media (prefers-reduced-motion: no-preference)')
  })

  it('uses fixed light/dark themes on color preview SVGs and forwards theme prop on layout SVGs', () => {
    expect(mount(ColorLightSvg).find('svg').attributes('data-theme')).toBe('light')
    expect(mount(ColorDarkSvg).find('svg').attributes('data-theme')).toBe('dark')
    expect(mount(LayoutFullSvg, { props: { theme: 'dark' } }).find('svg').attributes('data-theme')).toBe('dark')
  })

  it('generates non-colliding IDs across multiple instances on the same page', () => {
    const wrapper = mount({
      components: { AsideSidebarSvg },
      template: '<div><AsideSidebarSvg /><AsideSidebarSvg /></div>',
    })

    const svgs = wrapper.findAll('svg')
    expect(svgs).toHaveLength(2)

    const [first, second] = svgs
    const firstIds = Array.from(first!.element.querySelectorAll('[id]')).map(el => el.getAttribute('id'))
    const secondIds = Array.from(second!.element.querySelectorAll('[id]')).map(el => el.getAttribute('id'))

    expect(first!.attributes('id')).not.toBe(second!.attributes('id'))
    expect(firstIds.some(id => secondIds.includes(id))).toBe(false)
  })

  it('applies accessible role and label when ariaLabel is provided', () => {
    const wrapper = mount(MenuVercelSvg, {
      props: {
        ariaLabel: 'Vercel navigation preview',
      },
    })

    const svg = wrapper.find('svg')
    expect(svg.attributes('role')).toBe('img')
    expect(svg.attributes('aria-label')).toBe('Vercel navigation preview')
    expect(svg.attributes('aria-hidden')).toBeUndefined()
  })

  it('renders theme color preview SVG with theme class, dark class, and primary CSS tokens', () => {
    const sample = THEME_PRIMARY_COLORS[0]!
    const wrapper = mount(ThemeColorSvg, {
      props: { themeName: sample.theme, theme: 'dark' },
    })

    const svg = wrapper.find('svg')
    expect(svg.attributes('data-theme')).toBe('dark')
    expect(svg.classes()).toContain(`theme-${sample.theme}`)
    expect(svg.classes()).toContain('dark')
    expect(wrapper.html()).toContain('var(--primary)')
    expect(wrapper.html()).toContain('var(--primary-foreground)')
  })

  it.each(RADIUS)('renders theme radius preview SVG with proportional rx for radius %s', (r) => {
    const wrapper = mount(ThemeRadiusSvg, {
      props: { radius: r },
    })

    const rects = wrapper.findAll('rect')
    const cardRect = rects.find(el => el.attributes('width') === '120' && el.attributes('height') === '80')
    expect(cardRect).toBeDefined()
    const rx = Number(cardRect!.attributes('rx'))
    if (r === 0)
      expect(rx).toBe(0)
    else
      expect(rx).toBeGreaterThan(0)
  })
})
