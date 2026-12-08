import { memo, useEffect, useState } from 'react'
import {
  type AccessibilityProps,
  type LayoutChangeEvent,
  PixelRatio,
  ScrollView,
  View,
  type ViewProps,
} from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import {
  TabItem,
  TabItemMeasurement,
  type TabItemProps,
} from './TabItem/TabItem'
import { TabsNavButton } from './TabsNavButton'
import { useTabsScroll } from './useTabsScroll'

export interface TabsProps
  extends AccessibilityProps, Pick<ViewProps, 'testID' | 'onLayout' | 'style'> {
  /** Вкладки со стабильными ключами, подписями и необязательными иконкой, badge и testID */
  items: Array<
    Pick<
      TabItemProps,
      'Icon' | 'label' | 'badge' | 'testID' | 'accessibilityLabel'
    > & { key: string }
  >
  /** Индекс выбранной вкладки */
  activeIndex: number
  /** Сообщает индекс другой нажатой вкладки. Выбор меняется только через activeIndex */
  onChange: (index: number) => void
  /** Отключает нажатия и ручную прокрутку, по умолчанию false */
  disabled?: boolean
  /** content — ширина по содержимому, equal — равные доли. По умолчанию content */
  layout?: 'content' | 'equal'
  /** Разрешает горизонтальную прокрутку и автопрокрутку выбранной вкладки, по умолчанию false */
  scrollable?: boolean
  /** Нижняя граница ширины для равных вкладок с прокруткой. По умолчанию используется ширина самой широкой вкладки */
  minTabWidth?: number
  /** Показывает кнопки прокрутки при переполнении, по умолчанию false. Требует scrollable */
  showNavButtons?: boolean
  /** Стили содержимого ленты, включая отступы внутри прокручиваемой области */
  contentContainerStyle?: ViewProps['style']
  /** Общие стили кнопок вкладок, включая внутренние отступы. Применяются после стандартных стилей */
  tabStyle?: ViewProps['style']
}

interface TabLayout {
  x: number
  width: number
}

/**
 * Контролируемый список вкладок с анимированным индикатором выбора
 * Содержимое можно показывать отдельно через TabPanel
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=884-7324
 */
export const Tabs = memo<TabsProps>(
  ({
    items,
    activeIndex,
    onChange,
    disabled = false,
    layout = 'content',
    scrollable = false,
    minTabWidth = 0,
    showNavButtons = false,
    style,
    contentContainerStyle,
    tabStyle,
    testID,
    ...rest
  }) => {
    const { theme } = useUnistyles()
    const [tabsLayouts, setTabsLayouts] = useState<Record<string, TabLayout>>(
      {}
    )
    const measureWidth = layout === 'equal' && scrollable
    const { equalWidth, handleContentLayout } = useEqualTabWidth(
      items,
      measureWidth,
      minTabWidth
    )
    const getLayout = (item: TabsProps['items'][number] | undefined) =>
      item && tabsLayouts[item.key]
    const firstLayout = getLayout(items.at(0))
    const lastLayout = getLayout(items.at(-1))
    const activeLayout = getLayout(items[activeIndex])
    const activeLeft = activeLayout?.x ?? 0
    const activeWidth = activeLayout?.width ?? 0
    const lineLeft = useSharedValue(0)
    const lineWidth = useSharedValue(0)
    const duration = theme.components.tabs.root.transitionDuration
    const scroll = useTabsScroll({
      scrollable,
      showNavButtons,
      activeLeft,
      activeWidth,
    })

    const animatedStyles = useAnimatedStyle(() => ({
      width: lineWidth.value,
      left: lineLeft.value,
    }))

    useEffect(() => {
      lineLeft.value = withTiming(activeLeft, { duration })
      lineWidth.value = withTiming(activeWidth, { duration })
    }, [activeLeft, activeWidth, duration, lineLeft, lineWidth])

    const handleTabLayout = (event: LayoutChangeEvent, key: string) => {
      const { x, width } = event.nativeEvent.layout
      setTabsLayouts((current) => {
        const previous = current[key]

        if (previous?.x === x && previous.width === width) return current

        return { ...current, [key]: { x, width } }
      })
    }

    return (
      <View
        {...rest}
        collapsable={false}
        style={[styles.container, style]}
        testID={testID}
      >
        <View
          style={styles.track}
          testID='TabsTrack'
          onLayout={scroll.onTrackLayout}
        >
          {measureWidth ? (
            <View
              accessibilityElementsHidden
              importantForAccessibility='no-hide-descendants'
              pointerEvents='none'
              style={styles.measurements}
              testID='TabsWidthMeasurements'
            >
              {items.map(({ key, label, Icon, badge }) => (
                <TabItemMeasurement
                  Icon={Icon}
                  badge={badge}
                  key={key}
                  label={label}
                  style={tabStyle}
                  onLayout={(event) => handleContentLayout(event, key)}
                />
              ))}
            </View>
          ) : null}
          {scroll.withNavButtons ? (
            <TabsNavButton
              direction='previous'
              disabled={disabled || scroll.atStart}
              onPress={scroll.scrollPrevious}
            />
          ) : null}
          <ScrollView
            horizontal
            contentContainerStyle={[styles.list, contentContainerStyle]}
            ref={scroll.scrollRef}
            scrollEnabled={scrollable ? !disabled : false}
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            style={styles.viewport}
            testID='TabsViewport'
            onContentSizeChange={scroll.onContentSizeChange}
            onLayout={scroll.onViewportLayout}
            onScroll={scroll.onScroll}
          >
            {items.map(({ key, ...item }, index) => (
              <TabItem
                {...item}
                active={activeIndex === index}
                disabled={disabled}
                index={index}
                key={key}
                style={[
                  layout === 'equal' && styles.equalWidth(equalWidth),
                  tabStyle,
                ]}
                onLayout={(event) => handleTabLayout(event, key)}
                onPress={(nextIndex) => {
                  if (nextIndex !== activeIndex) onChange(nextIndex)
                }}
              />
            ))}
            {firstLayout && lastLayout ? (
              <View
                accessible={false}
                pointerEvents='none'
                style={styles.border(firstLayout, lastLayout)}
              />
            ) : null}
            <Animated.View
              accessible={false}
              pointerEvents='none'
              style={[styles.line, animatedStyles]}
              testID='TabsIndicator'
            />
          </ScrollView>
          {scroll.withNavButtons ? (
            <TabsNavButton
              direction='next'
              disabled={disabled || scroll.atEnd}
              onPress={scroll.scrollNext}
            />
          ) : null}
        </View>
      </View>
    )
  }
)

// В горизонтальной ленте Flexbox не может взять ширину самой широкой вкладки
// как минимум для всех. Для equal + scrollable получаем её замером содержимого.
const useEqualTabWidth = (
  items: TabsProps['items'],
  measureWidth: boolean,
  minTabWidth: number
) => {
  const [contentWidths, setContentWidths] = useState(
    () => new Map<string, number>()
  )
  const equalWidth = measureWidth
    ? items.reduce(
        (width, { key }) => Math.max(width, contentWidths.get(key) ?? 0),
        minTabWidth
      )
    : 0
  const handleContentLayout = (event: LayoutChangeEvent, key: string) => {
    // Один пиксель компенсирует округление при повторной раскладке текста.
    const width = event.nativeEvent.layout.width + 1 / PixelRatio.get()
    setContentWidths((current) =>
      current.get(key) === width ? current : new Map(current).set(key, width)
    )
  }

  return { equalWidth, handleContentLayout }
}

const styles = StyleSheet.create(({ components }) => ({
  container: { backgroundColor: components.tabs.tablist.background },
  track: { flexDirection: 'row' },
  measurements: { position: 'absolute', opacity: 0, flexDirection: 'row' },
  viewport: { flex: 1 },
  list: { flexDirection: 'row', flexGrow: 1, gap: components.tabs.tab.margin },
  equalWidth: (minWidth: number) => ({
    width: minWidth,
    minWidth,
    flexGrow: 1,
    flexShrink: 0,
    justifyContent: 'center',
  }),
  border: (first: TabLayout, last: TabLayout) => {
    const left = Math.min(first.x, last.x)
    const right = Math.max(first.x + first.width, last.x + last.width)

    return {
      position: 'absolute',
      left,
      width: right - left,
      bottom: 0,
      height: components.tabs.tablist.borderBottomWidth,
      backgroundColor: components.tabs.tablist.borderColor,
    }
  },
  line: {
    position: 'absolute',
    bottom: 0,
    height: components.tabs.activeBar.height,
    backgroundColor: components.tabs.tab.activeBorderColor,
  },
}))
