import { memo, useState } from 'react'
import { Pressable, type ViewProps } from 'react-native'
import Animated, {
  interpolateColor,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
} from 'react-native-reanimated'

import { StyleSheet, useUnistyles } from 'react-native-unistyles'
import { scheduleOnRN } from 'react-native-worklets'

import { type SvgSource, SvgUniversal } from '../../utils/SvgUniversal'

export interface SelectButtonItemProps extends Pick<
  ViewProps,
  'accessibilityLabel' | 'onLayout' | 'testID'
> {
  /** Индекс кнопки */
  index: number

  /** Обработчик нажатия на кнопку */
  onPress: () => void

  /**
   * Анимированное значение 0...n-1, где n - это количество кнопок.
   * Кнопка считается выбранной, если значение position равно индексу кнопки.
   */
  position: SharedValue<number>

  /** true - если кнопка недоступна для нажатия */
  disabled?: boolean

  /** Текст на кнопке. Может быть опущен для сегмента только с иконкой. */
  label?: string

  /**
   * Выбор размера элемента
   * @default 'base'
   */
  size?: 'small' | 'base' | 'large' | 'xlarge'

  /**
   * Показать или скрыть иконку внутри компонента
   * @default true
   */
  showIcon?: boolean

  /** SVG-иконка */
  Icon?: SvgSource
}

const iconSizes = {
  small: 'sm',
  base: 'md',
  large: 'lg',
  xlarge: 'xlg',
} as const

/**
 * Дочерний элемент компонента SelectButton. Не используется отдельно от SelectButton.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=24035-56
 */
export const SelectButtonItem = memo<SelectButtonItemProps>(
  ({
    accessibilityLabel,
    index,
    position,
    onPress,
    disabled,
    label,
    onLayout,
    testID,
    size = 'base',
    showIcon = true,
    Icon,
  }) => {
    const { theme } = useUnistyles()
    const { selectbutton, togglebutton } = theme.components
    const [hovered, setHovered] = useState(false)
    const [isSelected, setIsSelected] = useState(false)
    styles.useVariants({ size })

    const iconSize = selectbutton.extend.iconSize[iconSizes[size]]
    const textColor = selectbutton.colorScheme.extend.color
    const checkedTextColor = selectbutton.extend.checkedColor
    const disabledTextColor = togglebutton.colorScheme.root.disabledColor
    const iconColor = disabled
      ? togglebutton.colorScheme.icon.disabledColor
      : isSelected
        ? checkedTextColor
        : textColor

    const animatedColorStyle = useAnimatedStyle(() => ({
      color: disabled
        ? disabledTextColor
        : interpolateColor(
            position.value,
            [index - 1, index, index + 1],
            [textColor, checkedTextColor, textColor]
          ),
    }))

    useAnimatedReaction(
      () => position.value === index,
      (selected, previous) => {
        if (selected !== previous) {
          scheduleOnRN(setIsSelected, selected)
        }
      }
    )

    return (
      <Pressable
        accessibilityLabel={accessibilityLabel}
        accessibilityRole='button'
        accessibilityState={{ disabled, selected: isSelected }}
        disabled={disabled}
        style={[
          styles.container,
          hovered && !isSelected && !disabled && styles.hovered,
        ]}
        testID={testID || 'SelectButtonItem_TouchableOpacity'}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        onLayout={onLayout}
        onPress={onPress}
      >
        {Icon && showIcon ? (
          <SvgUniversal
            color={iconColor}
            height={iconSize}
            source={Icon}
            testID='SelectButtonItem_Icon'
            width={iconSize}
          />
        ) : null}
        {label ? (
          <Animated.Text
            style={[styles.label, animatedColorStyle]}
            testID='SelectButtonItem_Text'
          >
            {label}
          </Animated.Text>
        ) : null}
      </Pressable>
    )
  }
)

const styles = StyleSheet.create(({ components, semantic, fonts }) => ({
  container: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: components.selectbutton.extend.ext.borderRadius,
    paddingHorizontal: semantic.dimension.space[400],
    gap: components.togglebutton.root.gap,
    variants: {
      size: {
        small: { paddingVertical: semantic.dimension.space[100] },
        base: { paddingVertical: semantic.dimension.space[200] },
        large: {
          paddingHorizontal: semantic.dimension.space[700],
          paddingVertical: semantic.dimension.space[400],
          gap: components.togglebutton.extend.ext.gap,
        },
        xlarge: {
          paddingHorizontal: semantic.dimension.space[700],
          paddingVertical: semantic.dimension.space[600],
          gap: components.togglebutton.extend.ext.gap,
        },
      },
    },
  },
  hovered: {
    backgroundColor: components.togglebutton.colorScheme.root.hoverBackground,
  },
  label: {
    flexShrink: 1,
    textAlign: 'center',
    fontFamily: fonts.fontFamily.base,
    fontWeight: fonts.fontWeight.demibold,
    includeFontPadding: false,
    variants: {
      size: {
        small: {
          fontSize: fonts.fontSize[200],
          lineHeight: fonts.lineHeight[250],
        },
        base: {
          fontSize: fonts.fontSize[300],
          lineHeight: fonts.lineHeight[400],
        },
        large: {
          fontSize: fonts.fontSize[400],
          lineHeight: fonts.lineHeight[500],
        },
        xlarge: {
          fontSize: fonts.fontSize[500],
          lineHeight: fonts.lineHeight[600],
        },
      },
    },
  },
}))
