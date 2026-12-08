import { useCallback, useEffect, useRef, useState } from 'react'
import type {
  LayoutChangeEvent,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
} from 'react-native'

interface TabsScrollOptions {
  scrollable: boolean
  showNavButtons: boolean
  activeLeft: number
  activeWidth: number
}

export const useTabsScroll = ({
  scrollable,
  showNavButtons,
  activeLeft,
  activeWidth,
}: TabsScrollOptions) => {
  const scrollRef = useRef<ScrollView>(null)
  const scrollOffset = useRef(0)
  const revealPending = useRef(false)
  const [trackWidth, setTrackWidth] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [contentWidth, setContentWidth] = useState(0)
  const [edges, setEdges] = useState({ atStart: true, atEnd: true })
  const withNavButtons =
    scrollable &&
    showNavButtons &&
    trackWidth > 0 &&
    contentWidth > trackWidth + 1

  const updateEdges = useCallback(
    (x: number) => {
      if (!withNavButtons) return

      const atStart = x <= 1
      const atEnd = x + viewportWidth >= contentWidth - 1
      setEdges((current) =>
        current.atStart === atStart && current.atEnd === atEnd
          ? current
          : { atStart, atEnd }
      )
    },
    [withNavButtons, contentWidth, viewportWidth]
  )

  useEffect(() => {
    updateEdges(scrollOffset.current)
  }, [updateEdges])

  const scrollToOffset = useCallback(
    (x: number) => {
      const target = Math.max(
        0,
        Math.min(x, Math.max(0, contentWidth - viewportWidth))
      )

      if (target === scrollOffset.current) return

      scrollOffset.current = target
      scrollRef.current?.scrollTo({ x: target, animated: true })
      updateEdges(target)
    },
    [contentWidth, viewportWidth, updateEdges]
  )

  // Рост ленты сам по себе не должен сбрасывать ручную прокрутку.
  useEffect(() => {
    revealPending.current = scrollable
  }, [activeLeft, activeWidth, scrollable, viewportWidth])

  useEffect(() => {
    if (!scrollable || !revealPending.current || !activeWidth || !viewportWidth)
      return

    const activeRight = activeLeft + activeWidth

    // Ширина ленты может обновиться позже позиции вкладки.
    if (activeRight > contentWidth + 1) return

    revealPending.current = false
    const start = scrollOffset.current

    if (activeLeft < start || activeWidth > viewportWidth) {
      scrollToOffset(activeLeft)

      return
    }

    scrollToOffset(Math.max(start, activeRight - viewportWidth))
  }, [
    activeLeft,
    activeWidth,
    contentWidth,
    scrollable,
    scrollToOffset,
    viewportWidth,
  ])

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = event.nativeEvent.contentOffset.x
    scrollOffset.current = x
    updateEdges(x)
  }

  return {
    scrollRef,
    withNavButtons,
    atStart: edges.atStart,
    atEnd: edges.atEnd,
    onScroll,
    onTrackLayout: (event: LayoutChangeEvent) =>
      setTrackWidth(event.nativeEvent.layout.width),
    onViewportLayout: (event: LayoutChangeEvent) =>
      setViewportWidth(event.nativeEvent.layout.width),
    onContentSizeChange: setContentWidth,
    scrollPrevious: () =>
      scrollToOffset(scrollOffset.current - viewportWidth * 0.8),
    scrollNext: () =>
      scrollToOffset(scrollOffset.current + viewportWidth * 0.8),
  }
}
