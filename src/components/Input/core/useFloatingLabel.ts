import { useCallback, useEffect, useState } from 'react'
import type { LayoutChangeEvent, TextInputProps } from 'react-native'
import {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { styles } from './styles'
import { useInputFontScale } from './useInputFontScale'

export const useFloatingLabel = (
  active: boolean,
  nativeProps: Pick<
    TextInputProps,
    'allowFontScaling' | 'maxFontSizeMultiplier' | 'multiline'
  >
) => {
  const fontScale = useInputFontScale(nativeProps)
  const [containerHeight, setContainerHeight] = useState(0)
  const animation = useSharedValue(active ? 1 : 0)

  const singleLine = !nativeProps.multiline
  const inputStyle = styles.floatInput(singleLine, fontScale)
  const fontSize = styles.floatResting.fontSize
  const lineHeight = styles.floatResting.lineHeight
  const reducedFontSize = styles.floatReduced.fontSize
  const reducedLineHeight = styles.floatReduced.lineHeight
  const topInset = styles.floatReduced.top

  const centerY = (containerHeight + topInset - inputStyle.paddingBottom) / 2
  const restingTop = containerHeight
    ? centerY - (lineHeight * fontScale) / 2
    : styles.floatResting.top
  // Центрируем подпись и значение с учётом нативной высоты строки.
  const raisedTop =
    singleLine && containerHeight
      ? centerY - reducedLineHeight * fontScale
      : topInset

  useEffect(() => {
    animation.value = withTiming(active ? 1 : 0, { duration: 100 })
  }, [active, animation])

  const animatedContainerStyle = useAnimatedStyle(() => ({
    top: interpolate(animation.value, [0, 1], [restingTop, raisedTop]),
  }))
  const animatedTextStyle = useAnimatedStyle(() => ({
    fontSize: interpolate(animation.value, [0, 1], [fontSize, reducedFontSize]),
    lineHeight: interpolate(
      animation.value,
      [0, 1],
      [lineHeight, reducedLineHeight]
    ),
  }))

  const onContainerLayout = useCallback((event: LayoutChangeEvent) => {
    setContainerHeight(event.nativeEvent.layout.height)
  }, [])

  return {
    inputStyle,
    animatedContainerStyle,
    animatedTextStyle,
    onContainerLayout,
  }
}
