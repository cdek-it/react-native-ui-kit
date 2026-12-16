import { memo } from 'react'
import { type ColorValue, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { type SvgSource, SvgUniversal } from '../../utils/SvgUniversal'
import { Badge, type BadgeSeverity } from '../Badge/Badge'

interface MenuItemIconProps {
  readonly Icon: SvgSource
  readonly color: ColorValue
  readonly badgeSeverity?: BadgeSeverity
}

export const MenuItemIcon = memo<MenuItemIconProps>(
  ({ Icon, color, badgeSeverity }) => {
    const icon = (
      <SvgUniversal
        accessible={false}
        color={color}
        source={Icon}
        uniProps={({ components }) => ({
          width: components.menu.extend.iconSize,
          height: components.menu.extend.iconSize,
        })}
      />
    )

    if (!badgeSeverity) return icon

    return (
      <View>
        {icon}
        <Badge
          dot
          severity={badgeSeverity}
          style={styles.badge}
          testID='MenuItemIconBadge'
        />
      </View>
    )
  }
)

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    transform: [{ translateX: '50%' }, { translateY: '-50%' }],
  },
})
