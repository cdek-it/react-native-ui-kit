import { createContext, useContext, useLayoutEffect, useMemo } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { ToastOverlay } from './internal/ToastOverlay'
import { ToastStore } from './internal/ToastStore'
import type {
  ToastController,
  ToastControllerOptions,
  ToastProviderProps,
} from './types'

const Context = createContext<ToastController | null>(null)

/** Создаёт независимый контроллер. Передайте его одному ToastProvider. */
export const createToast = (
  options?: ToastControllerOptions
): ToastController => {
  return new ToastStore(options)
}

/** Возвращает стабильный контроллер ближайшего ToastProvider. */
export const useToast = (): ToastController => {
  const controller = useContext(Context)

  if (!controller) throw new Error('useToast must be used inside ToastProvider')

  return controller
}

/** Размещает две независимые стопки над содержимым полноэкранного контейнера. */
export const ToastProvider = ({
  children,
  controller,
  maxVisible = 4,
}: ToastProviderProps) => {
  const store = useMemo(() => controller ?? createToast(), [controller])

  if (!(store instanceof ToastStore))
    throw new Error(
      'ToastProvider requires a stable controller from createToast()'
    )

  const attach = useMemo(() => store.createBinding(), [store])
  useLayoutEffect(() => attach(), [attach])

  return (
    <Context.Provider value={store}>
      <View style={styles.root}>
        {children}
        <ToastOverlay maxVisible={maxVisible} store={store} />
      </View>
    </Context.Provider>
  )
}
const styles = StyleSheet.create({ root: { flex: 1 } })
