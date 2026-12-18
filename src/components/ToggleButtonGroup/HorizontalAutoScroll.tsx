import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'
import {
  I18nManager,
  type LayoutRectangle,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Platform,
  ScrollView,
  type ScrollViewProps,
  View,
} from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

interface HorizontalAutoScrollProps<Item> extends Pick<
  ScrollViewProps,
  | 'accessibilityLabel'
  | 'accessibilityRole'
  | 'contentContainerStyle'
  | 'style'
  | 'testID'
> {
  readonly items: readonly Item[]
  readonly getKey: (item: Item) => string
  readonly renderItem: (
    item: Item,
    key: string,
    revealItem: (key: string) => void
  ) => ReactNode
  readonly initialKey?: string
  readonly initialScrollOffset?: number
  readonly onScrollOffsetChange?: (offset: number) => void
}

interface ScrollMetrics {
  viewportWidth: number
  contentWidth: number
  offset: number
  initialized: boolean
  awaitingMomentumEnd: boolean
}

const getRevealOffset = (
  { x, width }: LayoutRectangle,
  { contentWidth, offset, viewportWidth }: ScrollMetrics,
  isRTL: boolean
) => {
  const start = isRTL ? contentWidth - x - width : x
  const end = start + width
  const viewportEnd = offset + viewportWidth

  if (start < offset || (width > viewportWidth && end > viewportEnd)) {
    return start
  }

  if (end > viewportEnd) {
    return end - viewportWidth
  }

  return offset
}

export const HorizontalAutoScroll = <Item,>({
  items,
  getKey,
  renderItem,
  initialKey,
  initialScrollOffset,
  onScrollOffsetChange,
  style,
  ...scrollViewProps
}: HorizontalAutoScrollProps<Item>) => {
  const scrollView = useRef<ScrollView>(null)
  const itemLayouts = useRef(new Map<string, LayoutRectangle>())
  const isRTL = I18nManager.isRTL
  const scroll = useRef<ScrollMetrics>({
    viewportWidth: 0,
    contentWidth: 0,
    offset: 0,
    initialized: false,
    awaitingMomentumEnd: false,
  })
  const [contentOffset, setContentOffset] = useState<
    ScrollViewProps['contentOffset'] | null
  >(null)
  const positioning =
    contentOffset === null &&
    (initialKey !== undefined || initialScrollOffset !== undefined)

  useEffect(() => {
    const keys = new Set(items.map(getKey))

    for (const key of itemLayouts.current.keys()) {
      if (!keys.has(key)) {
        itemLayouts.current.delete(key)
      }
    }
  }, [getKey, items])

  const revealItem = useCallback(
    (key: string) => {
      const layout = itemLayouts.current.get(key)
      const metrics = scroll.current

      if (!metrics.initialized || !layout) return

      const maxOffset = Math.max(
        0,
        metrics.contentWidth - metrics.viewportWidth
      )
      const target = Math.max(
        0,
        Math.min(getRevealOffset(layout, metrics, isRTL), maxOffset)
      )

      if (target !== metrics.offset) {
        metrics.awaitingMomentumEnd = true
        scrollView.current?.scrollTo({
          x: isRTL ? maxOffset - target : target,
          animated: true,
        })
      }
    },
    [isRTL]
  )

  const initializeScroll = () => {
    const metrics = scroll.current

    if (
      metrics.initialized ||
      !metrics.viewportWidth ||
      !metrics.contentWidth
    ) {
      return
    }

    let offset = initialScrollOffset

    if (offset === undefined && initialKey !== undefined) {
      const layout = itemLayouts.current.get(initialKey)

      // Размеры элемента могут прийти раньше обновлённой ширины содержимого.
      if (!layout || layout.x + layout.width > metrics.contentWidth + 1) return

      offset = getRevealOffset(layout, metrics, isRTL)
    }

    metrics.initialized = true

    if (offset === undefined) {
      setContentOffset(undefined)

      return
    }

    const maxOffset = Math.max(0, metrics.contentWidth - metrics.viewportWidth)
    const target = Math.max(0, Math.min(offset, maxOffset))
    metrics.offset = target

    // В RTL на iOS команда scrollTo зеркалит координату, а contentOffset принимает нативную.
    const x = isRTL && Platform.OS !== 'ios' ? maxOffset - target : target
    setContentOffset({ x, y: 0 })
  }

  const trackOffset = ({
    nativeEvent: { contentOffset, contentSize, layoutMeasurement },
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const maxOffset = Math.max(0, contentSize.width - layoutMeasurement.width)
    const offset = isRTL ? maxOffset - contentOffset.x : contentOffset.x
    scroll.current.offset = Math.max(0, Math.min(offset, maxOffset))
  }

  const saveOffset = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    trackOffset(event)
    onScrollOffsetChange?.(scroll.current.offset)
  }

  return (
    <ScrollView
      {...scrollViewProps}
      horizontal
      accessibilityElementsHidden={positioning}
      accessible={false}
      contentOffset={contentOffset ?? undefined}
      importantForAccessibility={positioning ? 'no-hide-descendants' : 'auto'}
      pointerEvents={positioning ? 'none' : undefined}
      ref={scrollView}
      scrollEventThrottle={16}
      showsHorizontalScrollIndicator={false}
      style={[style, positioning && styles.positioning]}
      onContentSizeChange={(width) => {
        scroll.current.contentWidth = width
        initializeScroll()
      }}
      onLayout={({ nativeEvent }) => {
        scroll.current.viewportWidth = nativeEvent.layout.width
        initializeScroll()
      }}
      onMomentumScrollBegin={() => {
        scroll.current.awaitingMomentumEnd = true
      }}
      onMomentumScrollEnd={(event) => {
        const metrics = scroll.current

        // iOS может отправить событие при снятии ряда с окна.
        if (!metrics.awaitingMomentumEnd) return

        metrics.awaitingMomentumEnd = false
        saveOffset(event)
      }}
      onScroll={trackOffset}
      onScrollBeginDrag={() => {
        const metrics = scroll.current
        metrics.awaitingMomentumEnd = false

        if (!metrics.initialized) {
          metrics.initialized = true
          setContentOffset(undefined)
        }
      }}
      onScrollEndDrag={saveOffset}
    >
      {items.map((item) => {
        const key = getKey(item)

        return (
          <View
            key={key}
            onLayout={({ nativeEvent }) => {
              itemLayouts.current.set(key, nativeEvent.layout)
              initializeScroll()
            }}
          >
            {renderItem(item, key, revealItem)}
          </View>
        )
      })}
    </ScrollView>
  )
}

const styles = StyleSheet.create({ positioning: { opacity: 0 } })
