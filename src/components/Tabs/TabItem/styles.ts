import type { TextStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(({ components, fonts, semantic }) => ({
  container: {
    alignItems: 'center',
    flexDirection: 'row',

    minHeight: semantic.dimension.size[700] + components.tabs.tab.padding * 2,
    gap: components.tabs.tab.gap,
    padding: components.tabs.tab.padding,

    backgroundColor: components.tabs.colorScheme.tab.background,
  },
  iconPlaceholder: { width: semantic.dimension.size[500] },
  text: {
    flexShrink: 1,
    fontFamily: fonts.fontFamily.base,
    fontWeight: components.tabs.tab.fontWeight as TextStyle['fontWeight'],
    fontSize: fonts.fontSize[300],
    lineHeight: fonts.lineHeight[300],
    letterSpacing: fonts.letterSpacing[500],
    verticalAlign: 'middle',
    includeFontPadding: false,

    color: components.tabs.tab.color,
  },
  pressedText: { color: components.tabs.tab.hoverColor },
  activeText: { color: components.tabs.tab.activeColor },
  disabledText: { color: components.tabs.tab.color },
  pressedContainer: {
    backgroundColor: components.tabs.colorScheme.tab.hoverBackground,
  },
  activeContainer: {
    backgroundColor: components.tabs.colorScheme.tab.activeBackground,
  },
  disabledContainer: { opacity: semantic.effects.opacity[50] },
  equalWidth: (minWidth: number) => ({
    width: minWidth,
    minWidth,
    flexGrow: 1,
    flexShrink: 0,
    justifyContent: 'center',
  }),
}))
