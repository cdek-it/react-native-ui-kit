import type { ReactNode } from 'react'
import { View } from 'react-native'

import { styles } from './styles'

interface InputTrailingContentProps {
  readonly paddingRight: number
  readonly children: ReactNode
}

export const InputTrailingContent = ({
  paddingRight,
  children,
}: InputTrailingContentProps) => (
  <View style={styles.trailingContent(paddingRight)}>{children}</View>
)
