import type { ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

export interface MenuProps extends ViewProps {
  /** Пункты MenuItem и группы MenuItemGroup в порядке отображения */
  readonly children: ReactNode
}

/**
 * Вертикальный список пунктов меню с общей рамкой и отступами.
 * Выбор раздела и обработку действий задаёт приложение.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-21806
 */
export const Menu = ({ children, style, ...props }: MenuProps) => (
  <View {...props} style={[styles.menu, style]}>
    {children}
  </View>
)

const styles = StyleSheet.create(({ components: { menu }, semantic }) => ({
  menu: {
    backgroundColor: menu.root.background,
    borderRadius: menu.root.borderRadius,
    borderColor: menu.root.borderColor,
    borderWidth: semantic.dimension.borderWidth[100],
    paddingHorizontal: menu.extend.paddingX,
    paddingVertical: menu.extend.paddingY,
    gap: menu.list.gap,
  },
}))
