import { useState } from 'react'
import {
  StyleSheet,
  Text,
  View,
  type TextProps,
  type TextInputProps,
  type StyleProp,
  type TextStyle,
} from 'react-native'

import Animated from 'react-native-reanimated'

import { placeholderStyles, placeholderViewport, styles } from './styles'
import type { useFloatingLabel } from './useFloatingLabel'
import { usePlaceholderAnimation } from './usePlaceholderAnimation'

interface InputPlaceholderProps {
  readonly nativeProps: TextInputProps
  readonly style: StyleProp<TextStyle>
  readonly floatingStyle?: ReturnType<
    typeof useFloatingLabel
  >['placeholderStyle']
  readonly isFilled: boolean
  readonly isFocused: boolean
  readonly isMotionReduced: boolean
  readonly isDanger: boolean
  readonly testID: string
  readonly onLayout?: TextInputProps['onLayout']
}

const ScrollingPlaceholder = ({
  isFloating,
  style,
  ...props
}: TextProps & { readonly isFloating: boolean }) => {
  const [width, setWidth] = useState(0)
  const [textWidth, setTextWidth] = useState(0)
  const distance = width > 0 ? textWidth - width : 0
  const { viewport, animatedStyle } = usePlaceholderAnimation(distance)

  const metrics = StyleSheet.flatten(style)
  const inset = metrics.paddingHorizontal ?? metrics.padding

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility='no-hide-descendants'
      pointerEvents='none'
      ref={viewport}
      style={[
        !isFloating && styles.placeholder,
        placeholderViewport,
        {
          marginLeft: metrics.paddingLeft ?? inset,
          marginRight: metrics.paddingRight ?? inset,
        },
      ]}
      testID={`${props.testID}Viewport`}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <Animated.View
        style={[placeholderStyles.track, animatedStyle]}
        testID={`${props.testID}Track`}
        onLayout={(event) => setTextWidth(event.nativeEvent.layout.width)}
      >
        <Text
          {...props}
          numberOfLines={1}
          style={[style, styles.scrollingPlaceholder]}
        />
      </Animated.View>
    </View>
  )
}

export const InputPlaceholder = ({
  nativeProps,
  style,
  floatingStyle,
  isFilled,
  isFocused,
  isMotionReduced,
  isDanger,
  testID,
  onLayout,
}: InputPlaceholderProps) => {
  const { placeholder, multiline } = nativeProps

  if (!placeholder || (isFilled && !multiline)) return null

  const isHidden = isFilled || (floatingStyle && !isFocused)
  const props: TextProps = {
    accessibilityElementsHidden: true,
    accessible: false,
    allowFontScaling: nativeProps.allowFontScaling,
    importantForAccessibility: 'no-hide-descendants',
    maxFontSizeMultiplier: nativeProps.maxFontSizeMultiplier,
    pointerEvents: 'none',
    style: [
      style,
      styles.placeholderText,
      isDanger && styles.dangerPlaceholder,
      nativeProps.placeholderTextColor && {
        color: nativeProps.placeholderTextColor,
      },
      isHidden && styles.hidden,
    ],
    testID,
    children: placeholder,
  }

  const text =
    !multiline && !isMotionReduced && !isHidden ? (
      <ScrollingPlaceholder
        key={placeholder}
        {...props}
        isFloating={!!floatingStyle}
      />
    ) : (
      <Text
        {...props}
        numberOfLines={multiline ? undefined : 1}
        style={[props.style, !floatingStyle && styles.placeholder]}
        onLayout={onLayout}
      />
    )

  return floatingStyle ? (
    <Animated.View
      pointerEvents='none'
      style={[styles.placeholder, floatingStyle]}
      testID={`${testID}Container`}
    >
      {text}
    </Animated.View>
  ) : (
    text
  )
}
