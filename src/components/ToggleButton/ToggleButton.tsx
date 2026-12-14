import { memo, useState } from 'react'
import {
  type AccessibilityProps,
  Image,
  type ImageSourcePropType,
  Pressable,
  type StyleProp,
  Text,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native'

import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { type SvgSource, SvgUniversal } from '../../utils/SvgUniversal'

export interface ToggleButtonProps
  extends AccessibilityProps, Pick<ViewProps, 'testID'> {
  /** Вызывается при нажатии. Для переключения обновите checked в родителе. */
  onPress: () => void
  /**
   * Включена ли кнопка.
   * @default false
   */
  checked?: boolean
  /**
   * Управление доступностью компонента
   * @default false
   */
  disabled?: boolean
  /** Скрывает текст. Передайте Icon или Image и постоянное имя в accessibilityLabel. */
  iconOnly?: boolean
  /**
   * Выбор позиции иконки. 'left' - иконка слева, 'right' - иконка справа, null - иконка скрыта
   * @default 'left'
   */
  iconPos?: 'left' | 'right' | null
  /** Текст на кнопке */
  label?: string
  /**
   * Выбор размера элемента
   * @default 'base'
   */
  size?: 'xlarge' | 'large' | 'base' | 'small'
  /** Дополнительная стилизация для контейнера компонента */
  style?: StyleProp<ViewStyle>
  /** Максимальное количество строк подписи. Остальной текст обрезается многоточием */
  numberOfLines?: number
  /** SVG-иконка. Если передана, то изображение не будет отображаться */
  Icon?: SvgSource
  /** Изображение. Будет отображаться, только если не передана иконка Icon */
  Image?: ImageSourcePropType
}

const iconSizes = {
  small: 'sm',
  base: 'md',
  large: 'lg',
  xlarge: 'lg',
} as const

const getButtonState = (
  checked: boolean,
  active: boolean,
  disabled: boolean
) => {
  if (disabled) return 'disabled'

  if (checked) return active ? 'checkedHover' : 'checked'

  return active ? 'hover' : 'unchecked'
}

/**
 * Кнопка с двумя состояниями. Иконка и изображение декоративны.
 * Для кнопки без текста задайте `accessibilityLabel`, чтобы скринридер
 * озвучивал её назначение.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=24035-60
 */
export const ToggleButton = memo<ToggleButtonProps>(
  ({
    onPress,
    checked = false,
    disabled = false,
    iconOnly: iconOnlyProp,
    iconPos = 'left',
    label,
    numberOfLines,
    size = 'base',
    style,
    Icon,
    Image: imageSource,
    testID,
    accessibilityState,
    ...rest
  }) => {
    const [pressed, setPressed] = useState(false)
    const [hovered, setHovered] = useState(false)
    const [focused, setFocused] = useState(false)
    const { theme } = useUnistyles()
    const { togglebutton } = theme.components
    const state = getButtonState(checked, pressed || hovered, disabled)

    toggleStyles.useVariants({ size, state })

    const iconOnly = iconOnlyProp || !label
    const iconSize = togglebutton.extend.iconSize[iconSizes[size]]
    const iconColors = togglebutton.colorScheme.icon
    const iconColor = {
      unchecked: iconColors.color,
      hover: iconColors.hoverColor,
      checked: iconColors.checkedColor,
      checkedHover: togglebutton.extend.checkedHoverColor,
      disabled: iconColors.disabledColor,
    }[state]

    const iconContent = Icon ? (
      <SvgUniversal
        color={iconColor}
        height={iconSize}
        source={Icon}
        testID={ToggleButtonTestId.icon}
        width={iconSize}
      />
    ) : imageSource ? (
      <Image
        resizeMode='contain'
        source={imageSource}
        style={toggleStyles.image(iconSize)}
        testID={ToggleButtonTestId.icon}
      />
    ) : null
    const icon = iconContent && (
      <View
        accessibilityElementsHidden
        importantForAccessibility='no-hide-descendants'
      >
        {iconContent}
      </View>
    )

    return (
      <Pressable
        accessibilityRole='togglebutton'
        accessibilityState={{ checked, disabled, ...accessibilityState }}
        disabled={disabled}
        style={[
          toggleStyles.container,
          focused && !disabled && toggleStyles.focused,
          style,
        ]}
        testID={testID || ToggleButtonTestId.root}
        onBlur={() => setFocused(false)}
        onFocus={() => setFocused(true)}
        onHoverIn={() => setHovered(true)}
        onHoverOut={() => setHovered(false)}
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        {...rest}
      >
        <View
          style={[
            toggleStyles.contentContainer,
            iconOnly && toggleStyles.iconOnly,
          ]}
          testID={ToggleButtonTestId.container}
        >
          {iconOnly ? (
            icon
          ) : (
            <>
              {iconPos === 'left' && icon}
              <Text
                numberOfLines={numberOfLines}
                style={toggleStyles.label}
                testID={ToggleButtonTestId.text}
              >
                {label}
              </Text>
              {iconPos === 'right' && icon}
            </>
          )}
        </View>
      </Pressable>
    )
  }
)

const toggleStyles = StyleSheet.create(({ components, semantic, fonts }) => {
  const { root, extend, colorScheme } = components.togglebutton
  const colors = colorScheme.root
  const { space, size, borderWidth, focusRing } = semantic.dimension
  const { neutral } = semantic.colorScheme.color.border

  return {
    container: {
      alignSelf: 'flex-start',
      maxWidth: '100%',
      borderRadius: root.borderRadius,
      borderWidth: borderWidth[100],
      variants: {
        state: {
          unchecked: {
            backgroundColor: colors.background,
            borderColor: colors.borderColor,
          },
          hover: {
            backgroundColor: colors.hoverBackground,
            borderColor: extend.hoverBorderColor,
          },
          checked: {
            backgroundColor: colors.checkedBackground,
            borderColor: colors.checkedBorderColor,
          },
          checkedHover: {
            backgroundColor: extend.checkedHoverBackground,
            borderColor: extend.checkedHoverBorderColor,
          },
          disabled: {
            backgroundColor: colors.disabledBackground,
            borderColor: colors.disabledBorderColor,
          },
        },
      },
    },
    focused: {
      boxShadow: [
        {
          offsetX: size.none,
          offsetY: size.none,
          spreadDistance: borderWidth[100],
          color: neutral.strong,
        },
        {
          offsetX: size.none,
          offsetY: size.none,
          spreadDistance: focusRing.width,
          color: neutral.focus,
        },
      ],
    },
    contentContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: space[400],
      paddingVertical: space[200],
      gap: root.gap,
      variants: {
        size: {
          small: { minHeight: fonts.lineHeight[300] + 2 * space[200] },
          base: { minHeight: fonts.lineHeight[500] + 2 * space[200] },
          large: {
            minHeight: fonts.lineHeight[500] + 2 * space[350],
            paddingHorizontal: space[700],
            paddingVertical: space[350],
            gap: extend.ext.gap,
          },
          xlarge: {
            minHeight: fonts.lineHeight[550] + 2 * space[400],
            paddingHorizontal: space[700],
            paddingVertical: space[400],
            gap: extend.ext.gap,
          },
        },
      },
    },
    iconOnly: {
      aspectRatio: 1,
      paddingHorizontal: space.none,
      paddingVertical: space.none,
    },
    image: (iconSize: number) => ({ width: iconSize, height: iconSize }),
    label: {
      flexShrink: 1,
      textAlign: 'center',
      fontFamily: fonts.fontFamily.heading,
      fontWeight: fonts.fontWeight.demibold,
      includeFontPadding: false,
      variants: {
        size: {
          small: {
            fontSize: fonts.fontSize[200],
            lineHeight: fonts.lineHeight[300],
          },
          base: {
            fontSize: fonts.fontSize[300],
            lineHeight: fonts.lineHeight[500],
          },
          large: {
            fontSize: fonts.fontSize[400],
            lineHeight: fonts.lineHeight[500],
          },
          xlarge: {
            fontSize: fonts.fontSize[400],
            lineHeight: fonts.lineHeight[550],
          },
        },
        state: {
          unchecked: { color: colors.color },
          hover: { color: colors.hoverColor },
          checked: { color: colors.checkedColor },
          checkedHover: { color: extend.checkedHoverColor },
          disabled: { color: colors.disabledColor },
        },
      },
    },
  }
})

export const ToggleButtonTestId = {
  root: 'ToggleButton',
  container: 'ToggleButton.container',
  text: 'ToggleButton.text',
  icon: 'ToggleButton.icon',
}
