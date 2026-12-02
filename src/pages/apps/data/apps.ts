import { Icon } from '@iconify/vue'
import { h } from 'vue'

import type { IApp } from '../type'

const apps: IApp[] = [
  {
    name: 'Telegram',
    logo: h(Icon, { icon: 'simple-icons:telegram' }),
    connected: false,
    desc: 'apps.items.telegram',
  },
  {
    name: 'Notion',
    logo: h(Icon, { icon: 'simple-icons:notion' }),
    connected: true,
    desc: 'apps.items.notion',
  },
  {
    name: 'Figma',
    logo: h(Icon, { icon: 'simple-icons:figma' }),
    connected: true,
    desc: 'apps.items.figma',
  },
  {
    name: 'Trello',
    logo: h(Icon, { icon: 'simple-icons:trello' }),
    connected: false,
    desc: 'apps.items.trello',
  },
  {
    name: 'Slack',
    logo: h(Icon, { icon: 'simple-icons:slack' }),
    connected: false,
    desc: 'apps.items.slack',
  },
  {
    name: 'Zoom',
    logo: h(Icon, { icon: 'simple-icons:zoom' }),
    connected: true,
    desc: 'apps.items.zoom',
  },
  {
    name: 'Stripe',
    logo: h(Icon, { icon: 'simple-icons:stripe' }),
    connected: false,
    desc: 'apps.items.stripe',
  },
  {
    name: 'Gmail',
    logo: h(Icon, { icon: 'simple-icons:gmail' }),
    connected: true,
    desc: 'apps.items.gmail',
  },
  {
    name: 'Medium',
    logo: h(Icon, { icon: 'simple-icons:medium' }),
    connected: false,
    desc: 'apps.items.medium',
  },
  {
    name: 'Skype',
    logo: h(Icon, { icon: 'simple-icons:skype' }),
    connected: false,
    desc: 'apps.items.skype',
  },
  {
    name: 'Docker',
    logo: h(Icon, { icon: 'simple-icons:docker' }),
    connected: false,
    desc: 'apps.items.docker',
  },
  {
    name: 'GitHub',
    logo: h(Icon, { icon: 'simple-icons:github' }),
    connected: false,
    desc: 'apps.items.github',
  },
  {
    name: 'GitLab',
    logo: h(Icon, { icon: 'simple-icons:gitlab' }),
    connected: false,
    desc: 'apps.items.gitlab',
  },
  {
    name: 'Discord',
    logo: h(Icon, { icon: 'simple-icons:discord' }),
    connected: false,
    desc: 'apps.items.discord',
  },
  {
    name: 'WhatsApp',
    logo: h(Icon, { icon: 'simple-icons:whatsapp' }),
    connected: false,
    desc: 'apps.items.whatsapp',
  },
]

export default apps
