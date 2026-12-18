import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react-native'
import { Pressable } from 'react-native'
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { SvgUniversal } from '../../utils/SvgUniversal'

import { TAB_STRINGS } from './strings'

const FADE_START = 0.8

interface TabsNavButtonProps {
  readonly backgroundColor?: string
  readonly direction: 'previous' | 'next'
  readonly disabled: boolean
  readonly onPress: () => void
}

const NavButtonBackground = ({
  backgroundColor,
  direction,
}: Pick<TabsNavButtonProps, 'backgroundColor' | 'direction'>) => {
  const { theme } = useUnistyles()
  const { background, width } = theme.components.tabs.navButton
  const color = backgroundColor ?? background
  const previous = direction === 'previous'

  return (
    <Svg
      accessible={false}
      height={width}
      key={color}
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
          <Stop offset={FADE_START} stopColor={color} />
          <Stop offset={1} stopColor={color} stopOpacity={0} />
        </LinearGradient>
      </Defs>
      <Rect fill='url(#fade)' height='100%' width='100%' />
    </Svg>
  )
}

export const TabsNavButton = ({
  backgroundColor,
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
        <NavButtonBackground
          backgroundColor={backgroundColor}
          direction={direction}
        />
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

const styles = StyleSheet.create(({ components }) => {
  const { width } = components.tabs.navButton
  // Только прозрачная часть градиента должна перекрывать прокручиваемую ленту.
  const overlap = width * (1 - FADE_START)

  return {
    button: (direction: TabsNavButtonProps['direction']) => ({
      width,
      height: width,
      marginStart: direction === 'next' ? -overlap : 0,
      marginEnd: direction === 'previous' ? -overlap : 0,
      zIndex: 1,
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
    }),
    background: { position: 'absolute', top: 0, left: 0 },
  }
})
