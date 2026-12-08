import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react-native'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { SvgUniversal } from '../../utils/SvgUniversal'

import { TAB_STRINGS } from './strings'

interface TabsNavButtonProps {
  readonly direction: 'previous' | 'next'
  readonly disabled: boolean
  readonly onPress: () => void
}

export const TabsNavButton = ({
  direction,
  disabled,
  onPress,
}: TabsNavButtonProps) => (
  <Pressable
    accessible
    accessibilityLabel={
      direction === 'previous' ? TAB_STRINGS.previousTabs : TAB_STRINGS.nextTabs
    }
    accessibilityRole='button'
    accessibilityState={{ disabled }}
    disabled={disabled}
    style={[styles.button, disabled && styles.disabled]}
    onPress={onPress}
  >
    {({ pressed }) => (
      <SvgUniversal
        accessibilityElementsHidden
        accessible={false}
        importantForAccessibility='no-hide-descendants'
        source={direction === 'previous' ? IconChevronLeft : IconChevronRight}
        uniProps={({ components, semantic }) => ({
          width: semantic.dimension.size[500],
          height: semantic.dimension.size[500],
          color:
            pressed && !disabled
              ? components.tabs.navButton.hoverColor
              : components.tabs.navButton.color,
        })}
      />
    )}
  </Pressable>
)

const styles = StyleSheet.create(({ components, semantic }) => ({
  button: {
    width: components.tabs.navButton.width,
    height: components.tabs.navButton.width,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: semantic.dimension.borderRadius[500],
    backgroundColor: components.tabs.navButton.background,
  },
  disabled: { opacity: semantic.effects.opacity[50] },
}))
