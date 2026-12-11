import { StyleSheet } from 'react-native-unistyles'

export const overviewParameters = {
  layout: 'fullscreen',
  controls: { include: ['theme'] },
}

export const overviewStyles = StyleSheet.create(({ semantic }) => ({
  content: {
    paddingTop: semantic.dimension.space[400],
    paddingBottom: semantic.dimension.space[800],
  },
  column: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: semantic.dimension.space[400],
  },
}))
