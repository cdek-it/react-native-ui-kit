import { memo } from 'react'
import { type LayoutChangeEvent, Pressable, type ViewProps } from 'react-native'

import type { OnTabMeasure, TabItemData } from '../types'

import { TabItemContent } from './TabItemContent'
import { styles } from './styles'

export interface TabItemProps
  extends Omit<TabItemData, 'key'>, Pick<ViewProps, 'style'> {
  tabKey: string
  index: number
  active?: boolean
  disabled?: boolean
  equalWidth?: number
  onMeasure?: OnTabMeasure
  onLayout?: (key: string, event: LayoutChangeEvent) => void
  onPress: (index: number) => void
}

/**
 * Кнопка вкладки внутри Tabs
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=884-7248
 */
export const TabItem = memo<TabItemProps>(
  ({
    tabKey,
    equalWidth,
    Icon,
    label,
    badge,
    index,
    onPress,
    disabled = false,
    active = false,
    accessibilityLabel,
    onLayout,
    onMeasure,
    testID,
    style,
  }) => {
    return (
      <Pressable
        accessible
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityRole='tab'
        accessibilityState={{ selected: active, disabled }}
        disabled={disabled}
        style={({ pressed }) => [
          styles.container,
          pressed && styles.pressedContainer,
          active && styles.activeContainer,
          disabled && styles.disabledContainer,
          equalWidth !== undefined && styles.equalWidth(equalWidth),
          style,
        ]}
        testID={testID ?? TestId.Container + index}
        onLayout={(event) => onLayout?.(tabKey, event)}
        onPress={() => {
          if (!active) onPress(index)
        }}
      >
        {({ pressed }) => (
          <TabItemContent
            Icon={Icon}
            badge={badge}
            disabled={disabled}
            isActive={active}
            isPressed={pressed}
            label={label}
            onBadgeLayout={({ nativeEvent }) =>
              onMeasure?.(tabKey, 'badge', nativeEvent.layout.width)
            }
          />
        )}
      </Pressable>
    )
  }
)

export enum TestId {
  Container = 'TabItem_Container',
}
