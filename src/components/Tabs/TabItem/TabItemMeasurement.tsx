import { memo } from 'react'
import { Text, View, type ViewProps } from 'react-native'

import type { OnTabMeasure } from '../types'

import { styles } from './styles'

interface TabItemMeasurementProps {
  tabKey: string
  label: string
  hasIcon: boolean
  hasBadge: boolean
  style?: ViewProps['style']
  onMeasure: OnTabMeasure
}

// Пустой слот сохраняет gap. Ширину badge получаем с видимой вкладки,
// чтобы не монтировать пользовательские компоненты второй раз.
export const TabItemMeasurement = memo<TabItemMeasurementProps>(
  ({ tabKey, label, hasIcon, hasBadge, style, onMeasure }) => (
    <View
      style={[styles.container, style]}
      onLayout={({ nativeEvent }) =>
        onMeasure(tabKey, 'content', nativeEvent.layout.width)
      }
    >
      {hasIcon ? <View style={styles.iconPlaceholder} /> : null}
      <Text numberOfLines={1} style={styles.text}>
        {label}
      </Text>
      {hasBadge ? <View /> : null}
    </View>
  )
)
