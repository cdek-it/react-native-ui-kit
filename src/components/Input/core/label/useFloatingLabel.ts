import { useCallback, useState } from 'react'
import type { LayoutChangeEvent } from 'react-native'

import { styles } from './styles'

interface FloatingLabelOptions {
  focused: boolean
  filled: boolean
  singleLine: boolean
  fontScale: number
  reduceMotion: boolean
}

export const useFloatingLabel = ({
  focused,
  filled,
  singleLine,
  fontScale,
  reduceMotion,
}: FloatingLabelOptions) => {
  const [containerHeight, setContainerHeight] = useState(0)

  const inputStyle = styles.floatInput(singleLine, fontScale)
  const lineHeight = styles.floatResting.lineHeight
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

  const active = focused || filled
  // При автозаполнении подпись и значение должны занять свои места в одном кадре.
  const duration = reduceMotion || filled || !containerHeight ? 0 : 100
  const onContainerLayout = useCallback((event: LayoutChangeEvent) => {
    setContainerHeight(event.nativeEvent.layout.height)
  }, [])

  return {
    inputStyle,
    placeholderStyle: {
      opacity: focused ? 1 : 0,
      transitionProperty: 'opacity' as const,
      transitionDelay: focused ? duration : 0,
      transitionDuration: 0,
    },
    containerStyle: {
      top: raisedTop,
      transform: [{ translateY: active ? 0 : restingTop - raisedTop }],
      transitionProperty: 'transform' as const,
      transitionDuration: duration,
    },
    // Анимация размера текста на Android на один кадр сбрасывает метрики строки.
    textStyle: {
      fontSize: active
        ? styles.floatReduced.fontSize
        : styles.floatResting.fontSize,
      lineHeight: active ? reducedLineHeight : lineHeight,
    },
    onContainerLayout,
  }
}
