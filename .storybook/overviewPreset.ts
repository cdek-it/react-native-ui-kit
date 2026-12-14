import { StyleSheet } from 'react-native-unistyles'

export const overviewParameters = {
  layout: 'fullscreen',
  controls: { include: ['theme'] },
}

export const overviewFormScrollProps = {
  automaticallyAdjustKeyboardInsets: true,
  keyboardShouldPersistTaps: 'handled',
} as const

export const overviewStyles = StyleSheet.create(({ semantic }) => ({
  content: {
    paddingTop: semantic.dimension.space[400],
    paddingBottom: semantic.dimension.space[800],
  },
  column: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    paddingHorizontal: semantic.dimension.space[400],
  },
  sections: { gap: semantic.dimension.space[800] },
  section: { gap: semantic.dimension.space[200] },
  sectionHeader: { gap: semantic.dimension.space[100] },
  examples: { gap: semantic.dimension.space[500] },
  note: { color: semantic.colorScheme.color.fg.subtle },
  link: { textDecorationLine: 'underline' },
}))
