import { memo, type ReactNode } from 'react'
import {
  Text,
  Pressable,
  View,
  type TextStyle,
  type ViewProps,
} from 'react-native'

import { StyleSheet } from 'react-native-unistyles'

import { type SvgSource, SvgUniversal } from '../../../utils/SvgUniversal'

export interface TabItemProps extends Pick<
  ViewProps,
  'testID' | 'onLayout' | 'style'
> {
  /** SVG-иконка */
  Icon?: SvgSource

  /** Подпись и доступное имя вкладки */
  label: string

  /** Доступное имя вместо label, например с количеством из badge. Видимую подпись не меняет */
  accessibilityLabel?: string

  /** Неинтерактивное дополнительное содержимое. Не озвучивается скринридером */
  badge?: ReactNode

  /** Индекс этой табы **/
  index: number

  /** Обработчик нажатия на кнопку */
  onPress: (index: number) => void

  /** Признак доступности компонента */
  disabled?: boolean

  /** Признак активен ли компонент */
  active?: boolean
}

/**
 * Кнопка вкладки внутри Tabs
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=884-7248
 */
export const TabItem = memo<TabItemProps>(
  ({
    Icon,
    label,
    badge,
    index,
    onPress,
    disabled = false,
    active = false,
    accessibilityLabel,
    onLayout,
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
          style,
        ]}
        testID={testID ?? TestId.Container + index}
        onLayout={onLayout}
        onPress={() => onPress(index)}
      >
        {({ pressed }) => (
          <TabItemContent
            Icon={Icon}
            active={active}
            badge={badge}
            disabled={disabled}
            isPressed={pressed}
            label={label}
          />
        )}
      </Pressable>
    )
  }
)

type TabItemContentProps = Pick<
  TabItemProps,
  'Icon' | 'label' | 'badge' | 'active' | 'disabled'
> & { readonly isPressed?: boolean }

const TabItemContent = ({
  Icon,
  label,
  badge,
  active,
  disabled,
  isPressed,
}: TabItemContentProps) => (
  <>
    {Icon ? (
      <SvgUniversal
        accessibilityElementsHidden
        accessible={false}
        importantForAccessibility='no-hide-descendants'
        source={Icon}
        uniProps={({ components, semantic }) => {
          return {
            width: semantic.dimension.size[500],
            height: semantic.dimension.size[500],
            color: disabled
              ? components.tabs.tab.color
              : active
                ? components.tabs.tab.activeColor
                : isPressed
                  ? components.tabs.tab.hoverColor
                  : components.tabs.tab.color,
          }
        }}
      />
    ) : null}
    <Text
      accessible={false}
      numberOfLines={1}
      style={[
        styles.text,
        isPressed && styles.pressedText,
        active && styles.activeText,
        disabled && styles.disabledText,
      ]}
    >
      {label}
    </Text>
    {badge !== null && badge !== undefined && typeof badge !== 'boolean' ? (
      <View
        accessibilityElementsHidden
        accessible={false}
        importantForAccessibility='no-hide-descendants'
      >
        {badge}
      </View>
    ) : null}
  </>
)

type TabItemMeasurementProps = Pick<
  TabItemProps,
  'Icon' | 'label' | 'badge' | 'onLayout' | 'style'
>

export const TabItemMeasurement = ({
  onLayout,
  style,
  ...content
}: TabItemMeasurementProps) => (
  <View style={[styles.container, style]} onLayout={onLayout}>
    <TabItemContent {...content} />
  </View>
)

const styles = StyleSheet.create(({ components, semantic, fonts }) => ({
  container: {
    alignItems: 'center',
    flexDirection: 'row',

    minHeight: semantic.dimension.size[700] + components.tabs.tab.padding * 2,
    gap: components.tabs.tab.gap,
    padding: components.tabs.tab.padding,

    backgroundColor: components.tabs.colorScheme.tab.background,
  },
  pressedContainer: {
    backgroundColor: components.tabs.colorScheme.tab.hoverBackground,
  },
  activeContainer: {
    backgroundColor: components.tabs.colorScheme.tab.activeBackground,
  },
  disabledContainer: { opacity: semantic.effects.opacity[50] },
  text: {
    flexShrink: 1,
    fontFamily: fonts.fontFamily.base,
    fontWeight: components.tabs.tab.fontWeight as TextStyle['fontWeight'],
    fontSize: fonts.fontSize[300],
    lineHeight: fonts.lineHeight[300],
    letterSpacing: fonts.letterSpacing[500],
    verticalAlign: 'middle',
    includeFontPadding: false,

    color: components.tabs.tab.color,
  },
  pressedText: { color: components.tabs.tab.hoverColor },
  activeText: { color: components.tabs.tab.activeColor },
  disabledText: { color: components.tabs.tab.color },
}))

export enum TestId {
  Container = 'TabItem_Container',
}
