import { useCallback, useEffect, useState } from 'react'
import {
  Platform,
  type LayoutChangeEvent,
  type TextInputProps,
} from 'react-native'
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
  const scale = useInputFontScale(nativeProps)
  const [labelHeight, setLabelHeight] = useState(0)
  const [containerHeight, setContainerHeight] = useState(0)
  const animation = useSharedValue(active ? 1 : 0)

  // В UITextField строка высотой с кегль обрезает верх цифр и скобок.
  const nativeLineHeight = Platform.OS === 'ios' && !nativeProps.multiline
  const inputStyle = styles.floatInput(nativeLineHeight)
  const fontSize = styles.floatResting.fontSize
  const lineHeight = styles.floatResting.lineHeight
  const reducedFontSize = styles.floatReduced.fontSize
  const reducedLineHeight = styles.floatReduced.lineHeight
  const reducedHeight = reducedLineHeight * scale
  // При переносе меняем масштаб всей подписи, чтобы фокус не менял число строк и высоту поля.
  const canWrap = scale > 1
  const labelScale = reducedFontSize / fontSize
  const reservedHeight = canWrap
    ? Math.max(reducedHeight, labelHeight * labelScale)
    : reducedHeight
  const topInset = styles.floatReduced.top
  const centeredOffset = (topInset - inputStyle.paddingBottom) / 2
  // Центрируем две строки макета независимо от высоты нативного ввода.
  const reducedTop =
    nativeLineHeight && containerHeight
      ? (containerHeight - reservedHeight - reducedHeight) / 2 + centeredOffset
      : topInset
  const centeredTop = containerHeight
    ? (containerHeight - labelHeight) / 2 + centeredOffset
    : styles.floatResting.top

  const animatedContainerStyle = useAnimatedStyle(() => ({
    top: interpolate(animation.value, [0, 1], [centeredTop, reducedTop]),
    transform: canWrap
      ? [{ scale: interpolate(animation.value, [0, 1], [1, labelScale]) }]
      : [],
  }))
  const animatedTextStyle = useAnimatedStyle(() => {
    if (canWrap) return { fontSize, lineHeight }

    return {
      fontSize: interpolate(
        animation.value,
        [0, 1],
        [fontSize, reducedFontSize]
      ),
      lineHeight: interpolate(
        animation.value,
        [0, 1],
        [lineHeight, reducedLineHeight]
      ),
    }
  })

  useEffect(() => {
    animation.value = withTiming(active ? 1 : 0, { duration: 100 })
  }, [active, animation])

  const onLabelLayout = useCallback((event: LayoutChangeEvent) => {
    setLabelHeight(event.nativeEvent.layout.height)
  }, [])
  const onContainerLayout = useCallback((event: LayoutChangeEvent) => {
    setContainerHeight(event.nativeEvent.layout.height)
  }, [])

  return {
    canWrap,
    inputStyle,
    animatedContainerStyle,
    animatedTextStyle,
    onLabelLayout,
    onContainerLayout,
    inputPaddingTop: Math.max(inputStyle.paddingTop, topInset + reservedHeight),
  }
}
