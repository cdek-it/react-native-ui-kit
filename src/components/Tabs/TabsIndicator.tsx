import { memo, useEffect } from 'react'
import { View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import type { TabLayout, TabsLayout } from './useTabsLayout'

export const TabsIndicator = memo<TabsLayout>(({ active, first, last }) => {
  const { theme } = useUnistyles()
  const activeLeft = active?.x ?? 0
  const activeWidth = active?.width ?? 0
  const lineLeft = useSharedValue(0)
  const lineWidth = useSharedValue(0)
  const duration = theme.components.tabs.root.transitionDuration
  const animatedStyles = useAnimatedStyle(() => ({
    width: lineWidth.value,
    left: lineLeft.value,
  }))

  useEffect(() => {
    lineLeft.value = withTiming(activeLeft, { duration })
    lineWidth.value = withTiming(activeWidth, { duration })
  }, [activeLeft, activeWidth, duration, lineLeft, lineWidth])

  return (
    <>
      {first && last ? (
        <View
          accessible={false}
          pointerEvents='none'
          style={styles.border(first, last)}
        />
      ) : null}
      <Animated.View
        accessible={false}
        pointerEvents='none'
        style={[styles.line, animatedStyles]}
        testID='TabsIndicator'
      />
    </>
  )
})

const styles = StyleSheet.create(({ components }) => ({
  border: (first: TabLayout, last: TabLayout) => {
    const left = Math.min(first.x, last.x)
    const right = Math.max(first.x + first.width, last.x + last.width)

    return {
      position: 'absolute',
      left,
      width: right - left,
      bottom: 0,
      height: components.tabs.tablist.borderBottomWidth,
      backgroundColor: components.tabs.tablist.borderColor,
    }
  },
  line: {
    position: 'absolute',
    bottom: 0,
    height: components.tabs.activeBar.height,
    backgroundColor: components.tabs.tab.activeBorderColor,
  },
}))
