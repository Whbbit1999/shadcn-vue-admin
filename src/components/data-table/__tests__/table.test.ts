// @vitest-environment happy-dom

import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { computed, effectScope, nextTick, shallowRef } from 'vue'

import { DEFAULT_PAGE_SIZE } from '@/constants/app'
import { DEFAULT_LOCALE, i18n, setAppLocale } from '@/plugins/i18n'

import type { DataTableColumnDef } from '../table'

import DataTable from '../data-table.vue'
import { clampServerPageIndex, useDataTable } from '../table'

interface Person {
  id: number
  name: string
  status: 'active' | 'inactive'
}

const data: Person[] = [
  { id: 1, name: 'Ada', status: 'active' },
  { id: 2, name: 'Grace', status: 'inactive' },
  { id: 3, name: 'Linus', status: 'active' },
]

const columns: DataTableColumnDef<Person>[] = [
  { accessorKey: 'name' },
  { accessorKey: 'status', filterFn: 'arrHas' },
]

describe('useDataTable', () => {
  it('renders a finite page count for client-side pagination', async () => {
    setAppLocale(DEFAULT_LOCALE)
    const wrapper = mount(DataTable<Person>, {
      props: { columns, data },
      global: {
        plugins: [i18n],
      },
    })

    expect(wrapper.text()).toContain('Page 1 of 1')
    expect(wrapper.text()).not.toContain('NaN')

    wrapper.unmount()
  })

  it('uses the shared default page size', () => {
    const scope = effectScope()
    const table = scope.run(() => useDataTable<Person>({ columns, data }))!

    expect(table.atoms.pagination.get().pageSize).toBe(DEFAULT_PAGE_SIZE)

    scope.stop()
  })

  it('owns filtering and pagination state', () => {
    const scope = effectScope()
    const table = scope.run(() => useDataTable<Person>({ columns, data }))!

    table.getColumn('status')?.setFilterValue(['active'])
    expect(table.getFilteredRowModel().rows).toHaveLength(2)

    table.setPageSize(1)
    table.nextPage()
    expect(table.atoms.pagination.get()).toEqual({ pageIndex: 1, pageSize: 1 })
    expect(table.getRowModel().rows[0]?.original.name).toBe('Linus')

    scope.stop()
  })

  it('uses controlled pagination for server-provided rows', async () => {
    const scope = effectScope()
    const pagination = shallowRef({ pageIndex: 0, pageSize: 2 })
    const rowCount = shallowRef(5)
    const table = scope.run(() => useDataTable<Person>({
      columns,
      data,
      manualPagination: true,
      rowCount,
      state: computed(() => ({ pagination: pagination.value })),
      onPaginationChange: (next) => {
        pagination.value = typeof next === 'function' ? next(pagination.value) : next
      },
    }))!

    expect(table.getRowModel().rows).toHaveLength(3)
    expect(table.getPageCount()).toBe(3)

    table.nextPage()
    expect(pagination.value).toEqual({ pageIndex: 1, pageSize: 2 })

    rowCount.value = 9
    await nextTick()
    expect(table.getPageCount()).toBe(5)

    scope.stop()
  })

  it('renders server-paginated total from rowCount without re-slicing and invokes onChange', async () => {
    setAppLocale(DEFAULT_LOCALE)
    const pagination = shallowRef({ pageIndex: 0, pageSize: 2 })
    const rowCount = shallowRef(9)
    const pageRows: Person[] = [
      { id: 1, name: 'Ada', status: 'active' },
      { id: 2, name: 'Grace', status: 'inactive' },
    ]

    const wrapper = mount(DataTable<Person>, {
      props: {
        columns,
        data: pageRows,
        serverPagination: {
          state: pagination.value,
          rowCount: rowCount.value,
          onChange: (next) => {
            pagination.value = typeof next === 'function' ? next(pagination.value) : next
          },
        },
      },
      global: {
        plugins: [i18n],
      },
    })

    // 9 total rows / pageSize 2 => 5 pages (must not use data.length = 2 => 1 page)
    expect(wrapper.text()).toContain('Page 1 of 5')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)

    const nextButton = wrapper.findAll('button').find(btn => btn.text().includes('Go to next page'))
    expect(nextButton).toBeDefined()
    await nextButton!.trigger('click')
    expect(pagination.value).toEqual({ pageIndex: 1, pageSize: 2 })

    await wrapper.setProps({ loading: true })
    expect(wrapper.find('table').attributes('aria-busy')).toBe('true')
    expect(wrapper.text()).not.toContain('Page 1 of 5')

    wrapper.unmount()
  })

  it('hides pagination on empty server results without mutating controlled pageIndex from stale totals', async () => {
    setAppLocale(DEFAULT_LOCALE)
    const pagination = shallowRef({ pageIndex: 0, pageSize: 10 })
    let changeCalls = 0
    const onChange = (next: any) => {
      changeCalls++
      pagination.value = typeof next === 'function' ? next(pagination.value) : next
    }

    const wrapper = mount(DataTable<Person>, {
      props: {
        columns,
        data,
        serverPagination: {
          state: pagination.value,
          rowCount: 12,
          onChange,
        },
      },
      global: { plugins: [i18n] },
    })

    // Changing pageIndex + pageSize while rowCount is still stale (omitting loading)
    // must NOT trigger a premature onChange clamp from DataTable.
    pagination.value = { pageIndex: 4, pageSize: 20 }
    await wrapper.setProps({
      serverPagination: {
        state: pagination.value,
        rowCount: 12,
        onChange,
      },
    })
    await nextTick()
    expect(changeCalls).toBe(0)
    expect(pagination.value).toEqual({ pageIndex: 4, pageSize: 20 })

    // Empty server result (rowCount = 0) hides pagination and shows empty state
    await wrapper.setProps({
      data: [],
      serverPagination: {
        state: { pageIndex: 0, pageSize: 10 },
        rowCount: 0,
        onChange,
      },
    })
    await nextTick()
    expect(wrapper.text()).not.toContain('Page ')
    expect(wrapper.text()).toContain('No result found.')

    wrapper.unmount()
  })

  it('clampServerPageIndex clamps out-of-range pageIndex using a confirmed response total', () => {
    expect(clampServerPageIndex({ pageIndex: 4, pageSize: 10 }, 12)).toEqual({ pageIndex: 1, pageSize: 10 })
    expect(clampServerPageIndex({ pageIndex: 4, pageSize: 10 }, 120)).toEqual({ pageIndex: 4, pageSize: 10 })
    expect(clampServerPageIndex({ pageIndex: 2, pageSize: 10 }, 15)).toEqual({ pageIndex: 1, pageSize: 10 })

    const unchanged = { pageIndex: 1, pageSize: 10 }
    expect(clampServerPageIndex(unchanged, 25)).toBe(unchanged)
    expect(clampServerPageIndex(unchanged, 0)).toBe(unchanged)
  })
})
