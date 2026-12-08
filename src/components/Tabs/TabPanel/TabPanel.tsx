import { memo, type ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

export interface TabPanelProps extends Pick<ViewProps, 'style'> {
  /** Текущий активный индекс */
  activeIndex: number
  /** Индекс этой панели **/
  index: number
  children?: ReactNode
}

/**
 * Показывает содержимое выбранной вкладки и размонтирует его при смене выбора
 * Стандартные отступы и фон можно переопределить через style
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=15923-59419
 */
export const TabPanel = memo<TabPanelProps>(
  ({ activeIndex, index, children, style, ...rest }) => {
    if (activeIndex !== index) {
      return null
    }

    return (
      <View {...rest} style={[styles.container, style]}>
        {children}
      </View>
    )
  }
)

const styles = StyleSheet.create(({ components }) => ({
  container: {
    padding: components.tabs.tabpanel.padding,
    backgroundColor: components.tabs.tabpanel.background,
  },
}))
