import { IconLock } from '@tabler/icons-react-native'
import { memo, useState, type ReactNode } from 'react'
import {
  View,
  Pressable,
  type ViewProps,
  type ColorValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native'

import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import type { SvgSource } from '../../utils/SvgUniversal'
import type { BadgeSeverity } from '../Badge/Badge'
import { Body, Caption } from '../Typography'

import { MenuItemIcon } from './MenuItemIcon'
import { MenuSeparator } from './MenuSeparator'

export interface MenuItemProps extends ViewProps {
  /** Заголовок пункта меню */
  title: string
  /** Пояснение под заголовком. По умолчанию передаётся в accessibilityValue.text */
  caption?: string
  /** SVG-иконка слева от заголовка */
  Icon?: SvgSource
  /**
   * @deprecated Цвет основной иконки определяется состоянием пункта меню, как у аксессуаров.
   * Переданное значение игнорируется.
   */
  iconColor?: ColorValue
  /** Цвет точки на основной иконке. Если точка сообщает важную информацию, включите её в доступное имя */
  badgeSeverity?: BadgeSeverity
  /** Иконка в начале строки перед основной иконкой */
  PrefixIcon?: SvgSource
  /** Иконка в конце строки после дополнительного содержимого */
  SuffixIcon?: SvgSource
  /** Содержимое справа от текста, например счётчик. Его размер влияет на доступную ширину текста */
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
  /** Разделитель над пунктом, по умолчанию скрыт */
  separator?: boolean
  /** Нажатие на строку. Само по себе не меняет selected */
  onPress?: () => void
  /**
   * Кастомные стили
   * Если нужно изменить отступы, не используйте `padding`.
   * Допускается использовать `paddingVertical`, `paddingHorizontal`, `paddingStart`, `paddingEnd`, `paddingLeft`, `paddingRight`, `paddingTop`, `paddingBottom`.
   */
  style?: StyleProp<ViewStyle>
}

/**
 * Пункт меню с иконками, подписью и дополнительным содержимым.
 * По умолчанию доступное имя задаёт title. Текущий раздел задаёт selected.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-24612
 */
export const MenuItem = memo<MenuItemProps>(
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
    const [hovered, setHovered] = useState(false)
    const { item, extend } = theme.components.menu
    const active = selected && !disabled
    const highlighted = !disabled && (hovered || focused)
    const iconColor = active
      ? extend.extItem.icon.activeColor
      : highlighted
        ? item.icon.focusColor
        : item.icon.color

    return (
      <View>
        {separator ? <MenuSeparator /> : null}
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
          style={({ pressed }) => [
            styles.container,
            highlighted && styles.containerFocused,
            active && styles.containerSelected,
            pressed && !disabled && styles.containerPressed,
            style,
            disabled && styles.containerDisabled,
          ]}
          testID={testID || 'menuItemButton'}
          onBlur={(event) => {
            setFocused(false)
            onBlur?.(event)
          }}
          onFocus={(event) => {
            setFocused(true)
            onFocus?.(event)
          }}
          onHoverIn={() => setHovered(true)}
          onHoverOut={() => setHovered(false)}
          onPress={onPress}
          {...rest}
          aria-selected={selected}
        >
          <View style={styles.contentContainer}>
            {PrefixIcon ? (
              <MenuItemIcon
                Icon={disabled ? IconLock : PrefixIcon}
                color={iconColor}
              />
            ) : null}
            {Icon ? (
              <MenuItemIcon
                Icon={Icon}
                badgeSeverity={badgeSeverity}
                color={iconColor}
              />
            ) : null}
            <View style={styles.textContainer}>
              <Body style={styles.title(active, highlighted)}>{title}</Body>
              {caption ? (
                <Caption style={styles.caption}>{caption}</Caption>
              ) : null}
            </View>
            {extra}
            {SuffixIcon ? (
              <MenuItemIcon
                Icon={disabled ? IconLock : SuffixIcon}
                color={iconColor}
              />
            ) : null}
          </View>
        </Pressable>
      </View>
    )
  }
)

const styles = StyleSheet.create(({ components, semantic, fonts }) => ({
  container: { borderRadius: components.menu.item.borderRadius },
  containerFocused: { backgroundColor: components.menu.item.focusBackground },
  containerSelected: {
    backgroundColor: components.menu.extend.extItem.activeBackground,
  },
  containerPressed: {
    backgroundColor: components.menu.extend.extItem.pressedBackground,
  },
  containerDisabled: {
    backgroundColor: semantic.colorScheme.color.bg.neutral.weak.disabled,
    opacity: semantic.effects.opacity[60],
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: components.menu.item.gap,
    paddingTop: components.menu.item.paddingTop,
    paddingRight: components.menu.item.paddingRight,
    paddingBottom: components.menu.item.paddingBottom,
    paddingLeft: components.menu.item.paddingLeft,
  },
  title: (active: boolean, highlighted: boolean) => ({
    lineHeight: fonts.lineHeight[300],
    color: active
      ? components.menu.extend.extItem.activeColor
      : highlighted
        ? components.menu.item.focusColor
        : components.menu.item.color,
  }),
  caption: {
    color: components.menu.extend.extItem.caption.color,
    fontSize: fonts.fontSize[100],
    lineHeight: fonts.lineHeight[250],
    letterSpacing: fonts.letterSpacing[500],
  },
  textContainer: { gap: components.menu.extend.extItem.caption.gap, flex: 1 },
}))
