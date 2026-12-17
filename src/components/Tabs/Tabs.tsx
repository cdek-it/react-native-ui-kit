import { memo } from 'react'
import {
  type AccessibilityProps,
  ScrollView,
  View,
  type ViewProps,
} from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { hasTabBadge, TabItem, TabItemMeasurement } from './TabItem'
import { TabsIndicator } from './TabsIndicator'
import { TabsNavButton } from './TabsNavButton'
import type { TabItemData } from './types'
import { useEqualTabWidth, useTabsLayout } from './useTabsLayout'
import { useTabsScroll } from './useTabsScroll'

export interface TabsProps
  extends AccessibilityProps, Pick<ViewProps, 'testID' | 'onLayout' | 'style'> {
  /** Вкладки со стабильными ключами и подписями. Отдельную вкладку можно отключить через items[].disabled */
  items: TabItemData[]
  /** Индекс выбранной вкладки */
  activeIndex: number
  /** Сообщает индекс другой нажатой вкладки. Выбор меняется только через activeIndex */
  onChange: (index: number) => void
  /** Блокирует выбор всех вкладок. Свайпы и стрелки прокрутки остаются доступны. По умолчанию false */
  disabled?: boolean
  /** content — ширина по содержимому, equal — равные доли. По умолчанию content */
  layout?: 'content' | 'equal'
  /** Разрешает горизонтальную прокрутку и автопрокрутку выбранной вкладки, по умолчанию false */
  scrollable?: boolean
  /** Нижняя граница ширины для равных вкладок с прокруткой. По умолчанию используется ширина самой широкой вкладки */
  minTabWidth?: number
  /** Показывает кнопки прокрутки при переполнении, по умолчанию false. Требует scrollable */
  showNavButtons?: boolean
  /** Цвет градиента под стрелками. По умолчанию из темы. На другой однотонной подложке передайте её цвет */
  navButtonBackgroundColor?: string
  /** Стили содержимого ленты, включая отступы внутри прокручиваемой области */
  contentContainerStyle?: ViewProps['style']
  /** Общие стили кнопок вкладок, включая внутренние отступы. Применяются после стандартных стилей */
  tabStyle?: ViewProps['style']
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
    navButtonBackgroundColor,
    style,
    contentContainerStyle,
    tabStyle,
    testID,
    ...rest
  }) => {
    const { layout: positions, onTabLayout } = useTabsLayout(items, activeIndex)
    const measureWidth = layout === 'equal' && scrollable
    const { equalWidth, onMeasure } = useEqualTabWidth(
      items,
      measureWidth,
      minTabWidth
    )
    const scroll = useTabsScroll({
      scrollable,
      showNavButtons,
      activeLeft: positions.active?.x ?? 0,
      activeWidth: positions.active?.width ?? 0,
    })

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
                  hasBadge={hasTabBadge(badge)}
                  hasIcon={Boolean(Icon)}
                  key={key}
                  label={label}
                  style={tabStyle}
                  tabKey={key}
                  onMeasure={onMeasure}
                />
              ))}
            </View>
          ) : null}
          {scroll.withNavButtons ? (
            <TabsNavButton
              backgroundColor={navButtonBackgroundColor}
              direction='previous'
              disabled={scroll.atStart}
              onPress={scroll.scrollPrevious}
            />
          ) : null}
          <ScrollView
            horizontal
            contentContainerStyle={[styles.list, contentContainerStyle]}
            keyboardShouldPersistTaps='handled'
            ref={scroll.scrollRef}
            scrollEnabled={scrollable}
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            style={styles.viewport}
            testID='TabsViewport'
            onContentSizeChange={scroll.onContentSizeChange}
            onLayout={scroll.onViewportLayout}
            onScroll={scroll.onScroll}
            onScrollBeginDrag={scroll.onScrollBeginDrag}
          >
            {items.map(({ key, ...item }, index) => (
              <TabItem
                {...item}
                active={activeIndex === index}
                disabled={disabled || item.disabled}
                equalWidth={layout === 'equal' ? equalWidth : undefined}
                index={index}
                key={key}
                style={tabStyle}
                tabKey={key}
                onLayout={onTabLayout}
                onMeasure={onMeasure}
                onPress={onChange}
              />
            ))}
            <TabsIndicator {...positions} />
          </ScrollView>
          {scroll.withNavButtons ? (
            <TabsNavButton
              backgroundColor={navButtonBackgroundColor}
              direction='next'
              disabled={scroll.atEnd}
              onPress={scroll.scrollNext}
            />
          ) : null}
        </View>
      </View>
    )
  }
)

const styles = StyleSheet.create(({ components }) => ({
  container: { backgroundColor: components.tabs.tablist.background },
  track: { flexDirection: 'row' },
  measurements: { position: 'absolute', opacity: 0, flexDirection: 'row' },
  viewport: { flex: 1 },
  list: { flexDirection: 'row', flexGrow: 1, gap: components.tabs.tab.margin },
}))
