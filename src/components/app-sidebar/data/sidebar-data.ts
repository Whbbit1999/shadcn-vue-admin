import { AudioWaveformIcon, CommandIcon, GalleryVerticalEndIcon } from '@lucide/vue'

import { navData } from '@/constants/sidebar-data'

import type { SidebarData, Team, User } from '../types'

const user: User = {
  name: 'shadcn',
  email: 'm@example.com',
  avatar: '/avatars/shadcn.jpg',
}

const teams: Team[] = [
  {
    name: 'Acme Inc',
    logo: GalleryVerticalEndIcon,
    plan: 'sidebar.plans.enterprise',
  },
  {
    name: 'Acme Corp.',
    logo: AudioWaveformIcon,
    plan: 'sidebar.plans.startup',
  },
  {
    name: 'Evil Corp.',
    logo: CommandIcon,
    plan: 'sidebar.plans.free',
  },
]

export const sidebarData: SidebarData = {
  user,
  teams,
  navMain: navData,
}
