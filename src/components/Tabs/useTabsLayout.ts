import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import {
  type LayoutChangeEvent,
  type LayoutRectangle,
  PixelRatio,
} from 'react-native'

import { hasTabBadge } from './TabItem'
import type { OnTabMeasure, TabItemData, TabWidth } from './types'

export type TabLayout = Pick<LayoutRectangle, 'x' | 'width'>

export interface TabsLayout {
  active?: TabLayout
  first?: TabLayout
  last?: TabLayout
}

const retainTabKeys = <T>(
  measurements: Map<string, T>,
  items: TabItemData[]
) => {
  const keys = new Set(items.map(({ key }) => key))

  for (const key of measurements.keys()) {
    if (!keys.has(key)) measurements.delete(key)
  }
}

export const useTabsLayout = (items: TabItemData[], activeIndex: number) => {
  const layouts = useRef(new Map<string, TabLayout>())
  const [layout, setLayout] = useState<TabsLayout>({})
  const first = items.at(0)?.key
  const last = items.at(-1)?.key
  const active = items[activeIndex]?.key
  const observed = useRef({ first, last, active })

  const updateLayout = useCallback(() => {
    const keys = observed.current
    const getLayout = (key?: string) =>
      key === undefined ? undefined : layouts.current.get(key)
    const next = {
      first: getLayout(keys.first),
      last: getLayout(keys.last),
      active: getLayout(keys.active),
    }
    setLayout((current) =>
      current.first === next.first &&
      current.last === next.last &&
      current.active === next.active
        ? current
        : next
    )
  }, [])

  useLayoutEffect(() => {
    retainTabKeys(layouts.current, items)
  }, [items])

  useLayoutEffect(() => {
    observed.current = { first, last, active }
    updateLayout()
  }, [first, last, active, updateLayout])

  const onTabLayout = useCallback(
    (key: string, event: LayoutChangeEvent) => {
      const { x, width } = event.nativeEvent.layout
      const previous = layouts.current.get(key)

      if (previous?.x === x && previous.width === width) return

      layouts.current.set(key, { x, width })
      const keys = observed.current

      if (key === keys.first || key === keys.last || key === keys.active) {
        updateLayout()
      }
    },
    [updateLayout]
  )

  return { layout, onTabLayout }
}

// Flexbox не может использовать ширину самой широкой вкладки как минимум для всех.
export const useEqualTabWidth = (
  items: TabItemData[],
  enabled: boolean,
  minTabWidth: number
) => {
  const widths = useRef(new Map<string, TabWidth>())
  const [equalWidth, setEqualWidth] = useState(0)
  const widest = useRef(0)

  const updateWidest = useCallback((width: number) => {
    if (widest.current === width) return

    widest.current = width
    setEqualWidth(width)
  }, [])

  const recalculate = useCallback(() => {
    let max = 0

    for (const { content, badge } of widths.current.values()) {
      if (content) max = Math.max(max, content + badge)
    }

    updateWidest(max)
  }, [updateWidest])

  useLayoutEffect(() => {
    if (!widths.current.size) return

    retainTabKeys(widths.current, items)

    for (const { key, badge } of items) {
      const size = widths.current.get(key)

      if (size) {
        if (!hasTabBadge(badge)) size.badge = 0

        if (!enabled) size.content = 0
      }
    }

    recalculate()
  }, [enabled, items, recalculate])

  const onMeasure = useCallback<OnTabMeasure>(
    (key, part, width) => {
      const size = widths.current.get(key) ?? { content: 0, badge: 0 }
      const previous = size.content + size.badge

      size[part] = width
      widths.current.set(key, size)

      if (!size.content) return

      const next = size.content + size.badge

      if (next > widest.current) {
        updateWidest(next)
      } else if (previous === widest.current && next < previous) {
        recalculate()
      }
    },
    [recalculate, updateWidest]
  )

  // Один пиксель компенсирует округление при повторной раскладке текста.
  const measured = equalWidth > 0 ? equalWidth + 1 / PixelRatio.get() : 0

  return {
    equalWidth: enabled ? Math.max(minTabWidth, measured) : 0,
    onMeasure,
  }
}
