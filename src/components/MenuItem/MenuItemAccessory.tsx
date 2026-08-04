import { IconLock } from '@tabler/icons-react-native'
import { memo, useMemo } from 'react'

import { View, type ColorValue } from 'react-native'

import { StyleSheet } from 'react-native-unistyles'

import { type SvgSource, SvgUniversal } from '../../utils/SvgUniversal'

export interface MenuItemAccessoryProps {
  /** SVG-иконка */
  readonly Icon: SvgSource
  /** Неактивное состояние. Если true, заменяет Icon на иконку замка. */
  readonly disabled?: boolean
  /** Цвет аксессуара для текущего состояния родительского пункта меню. */
  readonly color?: ColorValue
}

/**
 * Аксессуар элемента меню. Выводится в крайней левой или крайней правой позиции пункта меню.
 */
export const MenuItemAccessory = memo<MenuItemAccessoryProps>(
  ({ Icon, disabled, color }) => {
    const IconComponent = useMemo(
      () => (disabled ? IconLock : Icon),
      [Icon, disabled]
    )

    return (
      <View style={styles.container}>
        <SvgUniversal
          height={styles.icon.height}
          source={IconComponent}
          uniProps={({ components }) => ({
            color: color ?? components.menu.item.icon.color,
          })}
          width={styles.icon.width}
        />
      </View>
    )
  }
)

const styles = StyleSheet.create(({ components }) => ({
  container: { justifyContent: 'center' },
  icon: {
    width: components.menu.extend.iconSize,
    height: components.menu.extend.iconSize,
  },
}))
