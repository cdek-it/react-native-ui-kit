import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react-native'
import { Pressable } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { SvgUniversal } from '../../utils/SvgUniversal'

import { TAB_STRINGS } from './strings'

interface TabsNavButtonProps {
  readonly direction: 'previous' | 'next'
  readonly disabled: boolean
  readonly onPress: () => void
}

const NavButtonBackground = ({
  direction,
}: Pick<TabsNavButtonProps, 'direction'>) => {
  const { theme } = useUnistyles()
  const { background, width } = theme.components.tabs.navButton
  const previous = direction === 'previous'

  return (
    <Svg
      accessible={false}
      height={width}
      key={background}
      pointerEvents='none'
      style={styles.background}
      width={width}
    >
      <Defs>
        <LinearGradient
          id='fade'
          x1={previous ? '0%' : '100%'}
          x2={previous ? '100%' : '0%'}
          y1='0%'
          y2='0%'
        >
          <Stop offset='0.8' stopColor={background} />
          <Stop offset='1' stopColor={background} stopOpacity='0' />
        </LinearGradient>
      </Defs>
      <Rect fill='url(#fade)' height='100%' width='100%' />
    </Svg>
  )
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
    style={styles.button(direction)}
    onPress={onPress}
  >
    {({ pressed }) => (
      <>
        <NavButtonBackground direction={direction} />
        <SvgUniversal
          accessibilityElementsHidden
          accessible={false}
          importantForAccessibility='no-hide-descendants'
          source={direction === 'previous' ? IconChevronLeft : IconChevronRight}
          uniProps={({ components, semantic }) => ({
            width: semantic.dimension.size[500],
            height: semantic.dimension.size[500],
            opacity: disabled ? semantic.effects.opacity[50] : 1,
            color:
              pressed && !disabled
                ? components.tabs.navButton.hoverColor
                : components.tabs.navButton.color,
          })}
        />
      </>
    )}
  </Pressable>
)

const styles = StyleSheet.create(({ components }) => ({
  button: (direction: TabsNavButtonProps['direction']) => ({
    width: components.tabs.navButton.width,
    height: components.tabs.navButton.width,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    marginRight: direction === 'previous' ? -components.tabs.tab.padding : 0,
    marginLeft: direction === 'next' ? -components.tabs.tab.padding : 0,
  }),
  background: { position: 'absolute', top: 0, left: 0 },
}))
