import 'vue-router'

export {}

declare module 'vue-router' {
  interface RouteMeta {
    // if true, need user login
    auth?: boolean
    // must match a file in src/layouts/*.vue or false to disable layout
    layout?: 'default' | 'blank' | 'marketing' | false
  }
}
