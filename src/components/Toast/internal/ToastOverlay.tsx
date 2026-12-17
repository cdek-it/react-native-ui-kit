import { useEffect, useState, useSyncExternalStore } from 'react'
import { AppState, KeyboardAvoidingView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { ToastStack } from './ToastStack'
import type { ToastStore } from './ToastStore'

export const ToastOverlay = ({
  store,
  maxVisible,
}: {
  readonly store: ToastStore
  readonly maxVisible: number
}) => {
  const { top, bottom } = useSyncExternalStore(store.subscribe, store.snapshot)
  const [active, setActive] = useState(
    AppState.currentState !== 'background' &&
      AppState.currentState !== 'inactive'
  )
  const [height, setHeight] = useState(0)
  const [topHeight, setTopHeight] = useState(0)
  const [bottomHeight, setBottomHeight] = useState(0)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) =>
      setActive(state === 'active')
    )

    return () => subscription.remove()
  }, [])
  const conflict =
    height > 0 && top[0] && bottom[0] && topHeight + bottomHeight > height
  const hidden = conflict
    ? top[0].order > bottom[0].order
      ? 'top'
      : 'bottom'
    : null

  return (
    <KeyboardAvoidingView
      behavior='padding'
      pointerEvents='box-none'
      style={styles.overlay}
    >
      <View
        pointerEvents='box-none'
        style={styles.area}
        onLayout={(event) => setHeight(event.nativeEvent.layout.height)}
      >
        <ToastStack
          isActive={active}
          isHidden={hidden === 'top'}
          maxVisible={maxVisible}
          position='top'
          stack={top}
          store={store}
          onHeight={setTopHeight}
        />
        <ToastStack
          isActive={active}
          isHidden={hidden === 'bottom'}
          maxVisible={maxVisible}
          position='bottom'
          stack={bottom}
          store={store}
          onHeight={setBottomHeight}
        />
      </View>
    </KeyboardAvoidingView>
  )
}
const styles = StyleSheet.create(
  (
    {
      semantic: {
        dimension: { space },
      },
    },
    rt
  ) => ({
    overlay: { position: 'absolute', top: 0, bottom: 0, start: 0, end: 0 },
    area: {
      flex: 1,
      marginTop: rt.insets.top + space[400],
      marginBottom: rt.insets.bottom + space[400],
      marginHorizontal: space[400] + Math.max(rt.insets.left, rt.insets.right),
    },
  })
)
