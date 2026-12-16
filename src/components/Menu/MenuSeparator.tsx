import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

export const MenuSeparator = () => (
  <View style={styles.separator}>
    <View style={styles.line} />
  </View>
)

const styles = StyleSheet.create(({ components, semantic }) => ({
  separator: {
    height: semantic.dimension.space[100] * 2,
    justifyContent: 'center',
  },
  line: {
    height: semantic.dimension.borderWidth[100],
    backgroundColor: components.menu.separator.borderColor,
  },
}))
