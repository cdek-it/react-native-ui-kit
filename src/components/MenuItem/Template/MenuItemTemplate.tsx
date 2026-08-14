import { memo, useCallback, useState, type ReactNode } from 'react'
import {
  View,
  Pressable,
  type ViewProps,
  type ColorValue,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from 'react-native'

import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import type { SvgSource } from '../../../utils/SvgUniversal'
import type { BadgeSeverity } from '../../Badge/Badge'
import { Body, Caption } from '../../Typography'
import { MenuItemAccessory } from '../MenuItemAccessory'
import { MenuItemIcon } from '../MenuItemIcon'

export interface MenuItemTemplateProps extends ViewProps {
  /** Заголовок пункта меню */
  title: string
  /** Подзаголовок пункта меню */
  caption?: string
  /** SVG-иконка слева от заголовка */
  Icon?: SvgSource
  /**
   * @deprecated Цвет основной иконки определяется состоянием пункта меню, как у аксессуаров.
   * Переданное значение игнорируется.
   */
  iconColor?: ColorValue
  /** Цвет бейджа (точки) в правом верхнем углу иконки. Бейдж может выводиться только при наличии иконки. */
  badgeSeverity?: BadgeSeverity
  /** Аксессуар (SVG-иконка) в самой левой части пункта меню */
  PrefixIcon?: SvgSource
  /** Аксессуар (SVG-иконка) в самой правой части пункта меню */
  SuffixIcon?: SvgSource
  /**
   * Дополнительный контент пункта меню, выводится справа от текста. Может быть любым react компонентом. Важно! Размеры доплолнительного контента не контролируются пунктом меню и могут его растягивать. Использовать с осторожностью.
   */
  extra?: ReactNode
  /**
   * Отключает нажатия и визуальное выделение, применяет обычные цвета с непрозрачностью 60%.
   * Аксессуары заменяются замками. Значение selected сохраняется в доступном состоянии.
   */
  disabled?: boolean
  /**
   * Выбранное состояние пункта, по умолчанию false.
   * Управляется потребителем и не меняется автоматически при нажатии.
   * Имеет приоритет над accessibilityState.selected и aria-selected.
   */
  selected?: boolean
  /** Разделитель. Выводится как полоска сверху. Изменяет общую высоту элемента меню.*/
  separator?: boolean
  /** Обработчик нажатия */
  onPress?: () => void
  /**
   * Кастомные стили
   * Если нужно изменить отступы, не используйте `padding`.
   * Допускается использовать `paddingVertical`, `paddingHorizontal`, `paddingStart`, `paddingEnd`, `paddingLeft`, `paddingRight`, `paddingTop`, `paddingBottom`.
   */
  style?: StyleProp<ViewStyle>
}

/**
 * Шаблон пункта меню с иконками, подписью и дополнительным содержимым.
 * Цвета текста, основной иконки и аксессуаров задаются темой по текущему состоянию.
 * Отслеживает нативный фокус и отображает выбранность из selected.
 * Нажатие вызывает onPress; accessibilityState.selected формируется из selected.
 *
 * @see https://www.figma.com/design/HOLKdvQJ8jCLeX17s9d0Yf/UI-Kit--DS--v2.0?node-id=937-6724
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=24043-18237
 */
export const MenuItemTemplate = memo<MenuItemTemplateProps>(
  ({
    title,
    caption,
    Icon,
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- исключаем устаревший проп из нативных props
    iconColor: _iconColor,
    badgeSeverity,
    PrefixIcon,
    SuffixIcon,
    extra,
    separator,
    testID,
    onPress,
    onFocus,
    onBlur,
    disabled,
    selected = false,
    accessibilityState,
    style,
    ...rest
  }) => {
    const { theme } = useUnistyles()
    const [focused, setFocused] = useState(false)
    const { item, extend } = theme.components.menu
    const active = selected && !disabled
    const handleFocus = useCallback<NonNullable<ViewProps['onFocus']>>(
      (event) => {
        setFocused(true)
        onFocus?.(event)
      },
      [onFocus]
    )
    const handleBlur = useCallback<NonNullable<ViewProps['onBlur']>>(
      (event) => {
        setFocused(false)
        onBlur?.(event)
      },
      [onBlur]
    )
    const pressableStyle = useCallback(
      ({ pressed }: PressableStateCallbackType) => [
        styles.container,
        (pressed || focused) && styles.containerFocused,
        active && styles.containerSelected,
        active && (pressed || focused) && styles.containerSelectedFocused,
        style,
        disabled && styles.containerDisabled,
      ],
      [active, disabled, focused, style]
    )

    return (
      <View style={separator ? styles.separator : null}>
        <Pressable
          accessibilityLabel={title}
          accessibilityRole='button'
          accessibilityState={{
            ...accessibilityState,
            selected,
            disabled: Boolean(disabled),
          }}
          accessibilityValue={{ text: caption }}
          disabled={disabled}
          style={pressableStyle}
          testID={testID || 'menuItemButton'}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onPress={onPress}
          {...rest}
          aria-selected={selected}
        >
          {({ pressed }) => {
            const highlighted = !disabled && (pressed || focused)
            const stateIconColor = active
              ? extend.extItem.icon.activeColor
              : highlighted
                ? item.icon.focusColor
                : item.icon.color
            const iconStyle = {
              width: styles.icon.width,
              height: styles.icon.height,
              color: stateIconColor,
            }

            return (
              <View style={styles.contentContainer}>
                {PrefixIcon ? (
                  <MenuItemAccessory
                    Icon={PrefixIcon}
                    color={stateIconColor}
                    disabled={disabled}
                  />
                ) : null}
                <View style={styles.templateContainer}>
                  {Icon ? (
                    <MenuItemIcon
                      Icon={Icon}
                      badgeSeverity={badgeSeverity}
                      style={iconStyle}
                    />
                  ) : null}
                  <View style={styles.textContainer}>
                    <Body size='base' style={styles.title(active, highlighted)}>
                      {title}
                    </Body>
                    {caption ? (
                      <Caption style={styles.caption(active)}>
                        {caption}
                      </Caption>
                    ) : null}
                  </View>
                </View>
                {extra}
                {SuffixIcon ? (
                  <MenuItemAccessory
                    Icon={SuffixIcon}
                    color={stateIconColor}
                    disabled={disabled}
                  />
                ) : null}
              </View>
            )
          }}
        </Pressable>
      </View>
    )
  }
)

// `transparent` здесь — отсутствие фона и границы, а не цвет дизайн-системы:
// у menu.item нет background и borderColor, прозрачность не выражена semantic-токеном.
const styles = StyleSheet.create(({ components, semantic }) => ({
  container: {
    borderColor: 'transparent',
    borderWidth: semantic.dimension.borderWidth[100],
    borderRadius: components.menu.item.borderRadius,
    backgroundColor: 'transparent',
  },
  containerFocused: { backgroundColor: components.menu.item.focusBackground },
  containerSelected: {
    backgroundColor: components.menu.extend.extItem.activeBackground,
  },
  containerSelectedFocused: {
    backgroundColor: semantic.colorScheme.color.bg.neutral.strong.hover,
  },
  containerDisabled: {
    borderColor: 'transparent',
    backgroundColor: semantic.colorScheme.color.bg.neutral.weak.disabled,
    opacity: semantic.effects.opacity[60],
  },
  separator: {
    borderTopWidth: 1,
    borderTopColor: components.menu.separator.borderColor,
    paddingTop: components.menu.extend.extItem.caption.gap,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: components.menu.item.gap,
    paddingHorizontal: components.menu.item.paddingLeft,
    paddingVertical: components.menu.item.paddingTop,
  },
  title: (active: boolean, highlighted: boolean) => ({
    color: active
      ? components.menu.extend.extItem.activeColor
      : highlighted
        ? components.menu.item.focusColor
        : components.menu.item.color,
  }),
  caption: (active: boolean) => ({
    color: active
      ? components.menu.extend.extItem.activeColor
      : components.menu.extend.extItem.caption.color,
  }),
  templateContainer: {
    flexDirection: 'row',
    gap: semantic.dimension.space[200],
    flex: 1,
  },
  icon: {
    width: components.menu.extend.iconSize,
    height: components.menu.extend.iconSize,
  },
  textContainer: { gap: semantic.dimension.space[100], flex: 1 },
}))
