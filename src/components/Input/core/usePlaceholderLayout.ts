import { useCallback, useState } from 'react'
import type { LayoutChangeEvent } from 'react-native'

export const usePlaceholderLayout = (enabled = true) => {
  const [height, setHeight] = useState(0)
  const onLayout = useCallback((event: LayoutChangeEvent) => {
    setHeight(event.nativeEvent.layout.height)
  }, [])

  return enabled ? { minHeight: height, onLayout } : {}
}
