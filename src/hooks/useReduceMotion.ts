import { useSyncExternalStore } from 'react'
import { AccessibilityInfo } from 'react-native'
import { useReducedMotion as useInitialReduceMotion } from 'react-native-reanimated'

const listeners = new Set<() => void>()
let enabled: boolean | undefined
let stopWatching: () => void

const watchReduceMotion = () => {
  let waitingForInitialValue = true
  const update = (value: boolean) => {
    waitingForInitialValue = false

    if (enabled === value) return

    enabled = value
    listeners.forEach((notify) => notify())
  }

  const subscription = AccessibilityInfo.addEventListener(
    'reduceMotionChanged',
    update
  )

  // Событие может прийти раньше ответа на начальный запрос.
  AccessibilityInfo.isReduceMotionEnabled()
    .then((value) => {
      if (waitingForInitialValue) update(value)
    })
    .catch(() => {
      // Пока нет системного значения, используем настройку при запуске.
    })

  return () => {
    waitingForInitialValue = false
    subscription.remove()
    enabled = undefined
  }
}

const subscribe = (notify: () => void) => {
  listeners.add(notify)

  if (listeners.size === 1) stopWatching = watchReduceMotion()

  return () => {
    listeners.delete(notify)

    if (!listeners.size) stopWatching()
  }
}

const skipSubscription = () => () => undefined

export const useReduceMotion = (watch = true) => {
  const initial = useInitialReduceMotion()

  return useSyncExternalStore(
    watch ? subscribe : skipSubscription,
    () => enabled ?? initial
  )
}
