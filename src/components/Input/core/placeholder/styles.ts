import type { ViewStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

// Yoga нужен overflow: 'scroll' для измерения полной ширины текста.
// Unistyles исключает это значение при пересечении ViewStyle с ImageStyle.
export const placeholderViewport: ViewStyle = {
  flexDirection: 'row',
  overflow: 'scroll',
}

export const styles = StyleSheet.create(({ components, semantic }) => ({
  track: { flexGrow: 1, flexShrink: 0 },
  overlay: { position: 'absolute', left: 0, right: 0 },
  scrollingText: {
    paddingHorizontal: semantic.dimension.space.none,
    paddingLeft: semantic.dimension.space.none,
    paddingRight: semantic.dimension.space.none,
  },
  text: { color: components.inputtext.root.placeholderColor },
  danger: { color: components.inputtext.root.invalidPlaceholderColor },
  hidden: { opacity: 0 },
}))
