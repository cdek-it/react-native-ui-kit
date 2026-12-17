import {
  Text,
  type TextInputProps,
  type StyleProp,
  type TextStyle,
} from 'react-native'
import Animated from 'react-native-reanimated'

import { styles } from './styles'
import type { useFloatingLabel } from './useFloatingLabel'

interface InputPlaceholderProps {
  readonly nativeProps: TextInputProps
  readonly style: StyleProp<TextStyle>
  readonly floatingStyle?: ReturnType<
    typeof useFloatingLabel
  >['placeholderStyle']
  readonly isHidden: boolean
  readonly isDanger: boolean
  readonly testID: string
  readonly onLayout?: TextInputProps['onLayout']
}

export const InputPlaceholder = ({
  nativeProps,
  style,
  floatingStyle,
  isHidden,
  isDanger,
  testID,
  onLayout,
}: InputPlaceholderProps) => {
  if (!nativeProps.placeholder) return null

  const text = (
    <Text
      accessibilityElementsHidden
      accessible={false}
      allowFontScaling={nativeProps.allowFontScaling}
      importantForAccessibility='no-hide-descendants'
      maxFontSizeMultiplier={nativeProps.maxFontSizeMultiplier}
      numberOfLines={nativeProps.multiline ? undefined : 1}
      pointerEvents='none'
      style={[
        style,
        !floatingStyle && styles.placeholder,
        styles.placeholderText,
        isDanger && styles.dangerPlaceholder,
        nativeProps.placeholderTextColor && {
          color: nativeProps.placeholderTextColor,
        },
        isHidden && styles.hidden,
      ]}
      testID={testID}
      onLayout={onLayout}
    >
      {nativeProps.placeholder}
    </Text>
  )

  return floatingStyle ? (
    <Animated.View
      pointerEvents='none'
      style={[styles.placeholder, floatingStyle]}
    >
      {text}
    </Animated.View>
  ) : (
    text
  )
}
