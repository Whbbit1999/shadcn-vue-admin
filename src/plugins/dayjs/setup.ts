import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/en'
import 'dayjs/locale/zh-cn'

import { appLocale, getDayjsLocale, resolveSupportedLocale } from '@/plugins/i18n'

export function setupDayjs() {
  dayjs.extend(relativeTime)
  dayjs.locale(getDayjsLocale(resolveSupportedLocale(appLocale.value)))
}
