import type { ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { Body } from '../Typography'

import { MenuSeparator } from './MenuSeparator'

export interface MenuItemGroupProps extends ViewProps {
  /** Пункты меню в этой секции */
  readonly children: ReactNode
  /** Неинтерактивный заголовок в одну строку. Длинный текст сокращается многоточием */
  readonly title?: string
  /** Показывает разделитель над всей секцией, включая заголовок */
  // eslint-disable-next-line react/boolean-prop-naming -- Одно имя для разделителя у MenuItem и MenuItemGroup.
  readonly separator?: boolean
}

/**
 * Объединяет связанные пункты меню. Каждый пункт остаётся доступен отдельно.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-25381
 */
export const MenuItemGroup = ({
  children,
  title,
  separator,
  style,
  ...props
}: MenuItemGroupProps) => (
  <View {...props} style={[styles.group, style]}>
    {separator ? <MenuSeparator /> : null}
    {title ? (
      <Body accessibilityRole='header' numberOfLines={1} style={styles.title}>
        {title}
      </Body>
    ) : null}
    {children}
  </View>
)

const styles = StyleSheet.create(({ components: { menu }, fonts }) => ({
  group: { gap: menu.list.gap },
  title: {
    paddingTop: menu.submenuLabel.paddingTop,
    paddingRight: menu.submenuLabel.paddingRight,
    paddingBottom: menu.submenuLabel.paddingBottom,
    paddingLeft: menu.submenuLabel.paddingLeft,
    backgroundColor: menu.submenuLabel.background,
    color: menu.submenuLabel.color,
    fontSize: fonts.fontSize[100],
    lineHeight: fonts.lineHeight[200],
  },
}))
