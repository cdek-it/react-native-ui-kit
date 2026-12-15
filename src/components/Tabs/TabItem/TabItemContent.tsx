import type { ReactNode } from 'react'
import { Text, View, type ViewProps } from 'react-native'

import { SvgUniversal } from '../../../utils/SvgUniversal'

import type { TabItemData } from '../types'

import { styles } from './styles'

export const hasTabBadge = (badge: ReactNode): boolean =>
  badge !== null && badge !== undefined && typeof badge !== 'boolean'

interface TabItemContentProps extends Pick<
  TabItemData,
  'label' | 'Icon' | 'badge'
> {
  readonly isActive?: boolean
  readonly disabled?: boolean
  readonly isPressed?: boolean
  readonly onBadgeLayout?: ViewProps['onLayout']
}

export const TabItemContent = ({
  Icon,
  label,
  badge,
  isActive,
  disabled,
  isPressed,
  onBadgeLayout,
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
              : isActive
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
        isActive && styles.activeText,
        disabled && styles.disabledText,
      ]}
    >
      {label}
    </Text>
    {hasTabBadge(badge) ? (
      <View
        accessibilityElementsHidden
        accessible={false}
        importantForAccessibility='no-hide-descendants'
        onLayout={onBadgeLayout}
      >
        {badge}
      </View>
    ) : null}
  </>
)
