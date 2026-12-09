import { defineAsyncComponent, h } from 'vue'

import { Skeleton } from '@/components/ui/skeleton'

export default defineAsyncComponent({
  loader: () => import('./preview-svg-frame.vue'),
  delay: 0,
  suspensible: false,
  loadingComponent: () => h(Skeleton, {
    'aria-hidden': 'true',
    'class': 'w-full aspect-4/3 rounded-[10px] motion-reduce:animate-none',
  }),
})
