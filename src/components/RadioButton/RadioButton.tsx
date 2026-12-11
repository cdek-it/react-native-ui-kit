import { memo, useState, type ReactElement } from 'react'
import { Pressable, type PressableProps, View } from 'react-native'
import Animated from 'react-native-reanimated'
import { useUnistyles } from 'react-native-unistyles'

import type { CaptionSeverity, CaptionSeverityProps } from '../CaptionSeverity'
import { ControlCaption } from '../CaptionSeverity/CaptionSeverity'
import { Body } from '../Typography'

import { styles } from './RadioButton.styles'

export interface RadioButtonProps extends Omit<
  PressableProps,
  'children' | 'accessible' | 'accessibilityRole' | 'role' | 'aria-checked'
> {
  /**
   * Выбран ли вариант. Меняется только при обновлении prop
   * @default false
   */
  checked?: boolean
  /**
   * Блокирует взаимодействие
   * @default false
   */
  disabled?: boolean
  /**
   * Оформление ошибки
   * @default false
   */
  danger?: boolean
  /**
   * Обработчик нажатия. Выбором и исключением остальных вариантов управляет
   * потребитель. Повторное нажатие не снимает checked самостоятельно
   */
  onPress?: PressableProps['onPress']
  /** Текст справа от круга. По умолчанию задаёт доступное имя */
  label?: string
  /**
   * Дополнительная подпись. Отображается и без label.
   * Строка отображается серым текстом со стандартной иконкой.
   * Для своего оформления передайте {@link CaptionSeverity}.
   * Строка становится подсказкой. Для элемента можно задать accessibilityHint.
   */
  caption?: string | ReactElement<CaptionSeverityProps, typeof CaptionSeverity>
  /**
   * Расширяет область нажатия без изменения размера компонента.
   * Ограничена границами родителя
   * @default 10
   */
  hitSlop?: PressableProps['hitSlop']
}

/**
 * Управляемая радиокнопка с необязательными label и caption.
 * Вся строка — единая область нажатия и один accessibility-элемент.
 * Радиокнопка и label всегда выровнены по верхнему краю.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=17-13535
 */
export const RadioButton = memo<RadioButtonProps>(
  ({
    checked = false,
    disabled = false,
    danger = false,
    label,
    caption,
    style,
    testID = 'RadioButton_Pressable',
    hitSlop = 10,
    accessibilityLabel,
    accessibilityLabelledBy,
    accessibilityHint,
    accessibilityState,
    onFocus,
    onBlur,
    onHoverIn,
    onHoverOut,
    ...rest
  }) => {
    const [focused, setFocused] = useState(false)
    const [hovered, setHovered] = useState(false)
    // Обход Unistyles: нативное обновление цветов при смене темы
    // key={rt.themeName} пересоздаёт только внутренний Animated.View с актуальной палитрой
    // https://github.com/jpudysz/react-native-unistyles/issues/1007 исправление в Unistyles 3.6.0
    const { rt } = useUnistyles()
    const resolvedAccessibilityLabel =
      accessibilityLabel ??
      (accessibilityLabelledBy === undefined ? label : undefined)

    const captionText = typeof caption === 'string' ? caption : undefined
    const textContent = (label !== undefined || caption !== undefined) && (
      <View
        accessibilityElementsHidden
        accessible={false}
        importantForAccessibility='no-hide-descendants'
        style={styles.content}
      >
        {label !== undefined && (
          <Body size='base' style={styles.label}>
            {label}
          </Body>
        )}
        {captionText === undefined ? (
          caption
        ) : (
          <ControlCaption>{captionText}</ControlCaption>
        )}
      </View>
    )

    return (
      <Pressable
        {...rest}
        accessible
        accessibilityHint={accessibilityHint ?? captionText}
        accessibilityLabel={resolvedAccessibilityLabel}
        accessibilityLabelledBy={accessibilityLabelledBy}
        accessibilityRole='radio'
        accessibilityState={{ ...accessibilityState, checked, disabled }}
        disabled={disabled}
        hitSlop={hitSlop}
        style={(pressState) => [
          styles.root,
          typeof style === 'function' ? style(pressState) : style,
        ]}
        testID={testID}
        onBlur={(event) => {
          setFocused(false)
          onBlur?.(event)
        }}
        onFocus={(event) => {
          setFocused(true)
          onFocus?.(event)
        }}
        onHoverIn={(event) => {
          setHovered(true)
          onHoverIn?.(event)
        }}
        onHoverOut={(event) => {
          setHovered(false)
          onHoverOut?.(event)
        }}
      >
        {({ pressed }) => {
          const active = pressed || hovered

          return (
            <>
              <Animated.View
                accessibilityElementsHidden
                accessible={false}
                focusable={false}
                importantForAccessibility='no-hide-descendants'
                key={rt.themeName}
                pointerEvents='none'
                style={styles.circle({
                  checked,
                  active,
                  disabled,
                  focused,
                  danger,
                })}
              >
                {!disabled && (focused || danger) ? (
                  <View pointerEvents='none' style={styles.ring(danger)} />
                ) : null}
                <Animated.View
                  style={styles.center({ checked, active, disabled })}
                />
              </Animated.View>
              {textContent}
            </>
          )
        }}
      </Pressable>
    )
  }
)
