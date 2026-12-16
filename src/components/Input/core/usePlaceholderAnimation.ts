import { useCallback, useEffect, useRef } from 'react'
import { Dimensions, I18nManager, type View } from 'react-native'
import {
  type FrameInfo,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'

const PAUSE_MS = 1500
const OFFSCREEN_CHECK_MS = 3000
const FADE_MS = 350
const POINTS_PER_SECOND = 24
// После задержки UI-потока строка не должна за один кадр догонять пропущенное время.
const MAX_FRAME_MS = 1000 / 30

const isOnScreen = (view: View) => {
  const { top, bottom, left, right } = view.getBoundingClientRect()
  const { width, height } = Dimensions.get('window')

  return bottom > 0 && top < height && right > 0 && left < width
}

export const usePlaceholderAnimation = (distance: number) => {
  const viewport = useRef<View>(null)
  const pause = useRef<() => void>(null)
  const onFinish = useCallback(() => pause.current?.(), [])
  const elapsed = useSharedValue(0)
  const phaseEnd = useSharedValue(0)
  const scrollDuration = (distance / POINTS_PER_SECOND) * 1000
  const frame = useFrameCallback(
    useCallback(
      ({ timeSincePreviousFrame }: FrameInfo) => {
        'worklet'

        if (timeSincePreviousFrame === null || elapsed.value >= phaseEnd.value)
          return

        const step = Math.min(timeSincePreviousFrame, MAX_FRAME_MS)
        elapsed.value = Math.min(elapsed.value + step, phaseEnd.value)

        if (elapsed.value === phaseEnd.value) scheduleOnRN(onFinish)
      },
      [elapsed, phaseEnd, onFinish]
    ),
    false
  )

  useEffect(() => {
    if (scrollDuration <= 0) return

    let phase: 'scroll' | 'fade' = 'scroll'
    let timer: ReturnType<typeof setTimeout>

    const reset = () => {
      // setActive(false) не отменяет кадр, уже поставленный в очередь UI-потока.
      phaseEnd.value = 0
      frame.setActive(false)
      elapsed.value = 0
      phase = 'scroll'
    }

    // У поля внутри ScrollView нет события возврата на экран.
    const checkVisibility = () => {
      if (!viewport.current || !isOnScreen(viewport.current)) {
        if (frame.isActive || phase === 'fade') reset()

        timer = setTimeout(checkVisibility, OFFSCREEN_CHECK_MS)

        return
      }

      if (!frame.isActive) {
        if (phase === 'scroll') {
          elapsed.value = 0
          phaseEnd.value = scrollDuration
        } else {
          elapsed.value = scrollDuration
          phaseEnd.value = scrollDuration + 2 * FADE_MS
        }

        frame.setActive(true)
      }

      timer = setTimeout(checkVisibility, PAUSE_MS)
    }

    pause.current = () => {
      if (!frame.isActive) return

      frame.setActive(false)
      phase = phase === 'scroll' ? 'fade' : 'scroll'
      clearTimeout(timer)
      timer = setTimeout(checkVisibility, PAUSE_MS)
    }
    timer = setTimeout(checkVisibility, PAUSE_MS)

    return () => {
      pause.current = null
      clearTimeout(timer)
      reset()
    }
  }, [scrollDuration, elapsed, frame, phaseEnd])

  const endOffset = I18nManager.isRTL ? distance : -distance
  const animatedStyle = useAnimatedStyle(() => {
    if (scrollDuration <= 0)
      return { opacity: 1, transform: [{ translateX: 0 }] }

    const fadeTime = elapsed.value - scrollDuration
    const translateX =
      fadeTime < FADE_MS
        ? endOffset * Math.min(elapsed.value / scrollDuration, 1)
        : 0
    const fade = Math.min(1, Math.abs(fadeTime - FADE_MS) / FADE_MS)
    const opacity = fade * fade * (3 - 2 * fade)

    return { opacity, transform: [{ translateX }] }
  })

  return { viewport, animatedStyle }
}
