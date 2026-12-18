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

const hiddenNavigation = { withNavButtons: false, atStart: true, atEnd: true }

export const useTabsScroll = ({
  scrollable,
  showNavButtons,
  activeLeft,
  activeWidth,
}: TabsScrollOptions) => {
  const scrollRef = useRef<ScrollView>(null)
  const scrollOffset = useRef(0)
  const scrollTarget = useRef<number | null>(null)
  const revealPending = useRef(false)
  const widths = useRef({ track: 0, viewport: 0, content: 0 })
  const [navigation, setNavigation] = useState(hiddenNavigation)

  const updateNavigation = useCallback(
    (x: number) => {
      const { track, viewport, content } = widths.current

      if (
        !scrollable ||
        !showNavButtons ||
        track === 0 ||
        content <= track + 1
      ) {
        setNavigation(hiddenNavigation)

        return
      }

      const atStart = x <= 1
      const atEnd = x + viewport >= content - 1
      setNavigation((current) =>
        current.withNavButtons &&
        current.atStart === atStart &&
        current.atEnd === atEnd
          ? current
          : { withNavButtons: true, atStart, atEnd }
      )
    },
    [scrollable, showNavButtons]
  )

  useEffect(() => {
    updateNavigation(scrollOffset.current)
  }, [updateNavigation])

  const scrollToOffset = useCallback(
    (x: number) => {
      const { viewport, content } = widths.current
      const target = Math.max(0, Math.min(x, content - viewport))

      if (target === (scrollTarget.current ?? scrollOffset.current)) return

      scrollTarget.current = target
      scrollRef.current?.scrollTo({ x: target, animated: true })
      updateNavigation(target)
    },
    [updateNavigation]
  )

  const revealActiveTab = useCallback(() => {
    const { viewport, content } = widths.current

    if (!revealPending.current || !activeWidth || !viewport) return

    // Ширина ленты может обновиться позже позиции вкладки.
    const activeRight = activeLeft + activeWidth

    if (activeRight > content + 1) return

    revealPending.current = false
    // Во время анимации вкладка может быть видна только на промежуточном кадре.
    const start = scrollTarget.current ?? scrollOffset.current
    scrollToOffset(
      activeLeft < start || activeWidth > viewport
        ? activeLeft
        : Math.max(start, activeRight - viewport)
    )
  }, [activeLeft, activeWidth, scrollToOffset])

  useEffect(() => {
    if (!scrollable) scrollTarget.current = null

    revealPending.current = scrollable
    revealActiveTab()
  }, [scrollable, revealActiveTab])

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = event.nativeEvent.contentOffset.x
    scrollOffset.current = x

    if (
      scrollTarget.current !== null &&
      Math.abs(x - scrollTarget.current) <= 1
    ) {
      scrollTarget.current = null
    }

    if (navigation.withNavButtons) updateNavigation(x)
  }

  return {
    ...navigation,
    scrollRef,
    onScroll,
    onScrollBeginDrag: () => {
      scrollTarget.current = null
    },
    onTrackLayout: (event: LayoutChangeEvent) => {
      widths.current.track = event.nativeEvent.layout.width
      updateNavigation(scrollOffset.current)
    },
    onViewportLayout: (event: LayoutChangeEvent) => {
      const { width } = event.nativeEvent.layout

      if (widths.current.viewport === width) return

      widths.current.viewport = width
      updateNavigation(scrollOffset.current)
      revealPending.current = scrollable
      revealActiveTab()
    },
    onContentSizeChange: (width: number) => {
      widths.current.content = width
      updateNavigation(scrollOffset.current)
      // Рост ленты сам по себе не должен сбрасывать ручную прокрутку.
      revealActiveTab()
    },
    scrollPrevious: () =>
      scrollToOffset(scrollOffset.current - widths.current.viewport * 0.8),
    scrollNext: () =>
      scrollToOffset(scrollOffset.current + widths.current.viewport * 0.8),
  }
}
