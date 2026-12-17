import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { AccessibilityInfo, Animated, View } from 'react-native'
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import { useReducedMotion } from 'react-native-reanimated'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { Toast } from '../Toast'
import { styles as cardStyles } from '../Toast.styles'
import type { ToastPosition } from '../types'

import type { Entry, ToastStore } from './ToastStore'

interface StackProps {
  readonly position: ToastPosition
  readonly stack: Entry[]
  readonly store: ToastStore
  readonly isActive: boolean
  readonly isHidden: boolean
  readonly maxVisible: number
  readonly onHeight: (height: number) => void
}

export const ToastStack = (props: StackProps) => {
  const { stack } = props
  const [previous, setPrevious] = useState<Entry>()
  const front = stack[0]
  const finishExit = useCallback(() => setPrevious(undefined), [])
  // Сохраняем уходящую карточку до конца анимации, если её не сменил новый Toast.
  const isLeaving =
    previous &&
    !stack.includes(previous) &&
    (!front || previous.order > front.order)
  const entry = isLeaving ? previous : front
  useLayoutEffect(() => {
    if (!isLeaving) setPrevious(front)
  }, [front, isLeaving])

  if (!entry) return null

  return (
    <StackCard
      key={entry.id}
      {...props}
      entry={entry}
      isLeaving={!!isLeaving}
      onExit={finishExit}
    />
  )
}

const StackCard = ({
  stack,
  entry,
  position,
  store,
  isActive,
  isHidden,
  maxVisible,
  onHeight,
  isLeaving,
  onExit,
}: StackProps & {
  readonly entry: Entry
  readonly isLeaving: boolean
  readonly onExit: () => void
}) => {
  const { id, options } = entry
  const {
    showTimer,
    Icon,
    closable = true,
    duration,
    position: placement,
    dedupeKey,
    priority,
    onDismiss,
    ...content
  } = options
  const { theme } = useUnistyles()
  const reduced = useReducedMotion()
  const transition = reduced
    ? 0
    : theme.components.toast.root.transitionDuration
  const [entered, setEntered] = useState(false)
  const [remaining, setRemaining] = useState(entry.remaining)
  const progress = useRef(new Animated.Value(0)).current
  const horizontal = useRef(new Animated.Value(0)).current
  const direction = position === 'top' ? 1 : -1
  const depth = Math.min(stack.length, maxVisible) - 1
  const ready = entered && !isLeaving && isActive && !isHidden

  useEffect(() => {
    const finish = () => (isLeaving ? onExit() : setEntered(true))

    if (!transition) {
      progress.setValue(isLeaving ? 0 : 1)
      finish()

      return
    }

    const animation = Animated.timing(progress, {
      toValue: isLeaving ? 0 : 1,
      duration: transition,
      useNativeDriver: true,
    })
    animation.start(({ finished }) => {
      if (finished) finish()
    })

    return () => animation.stop()
  }, [isLeaving, progress, transition, onExit])

  useLayoutEffect(() => {
    if (!ready || stack[0] !== entry) return

    return store.resume(entry, setRemaining)
  }, [ready, entry, stack, store])

  useEffect(() => {
    if (!ready || entry.announced || !entry.clock) return

    const label =
      options.accessibilityLabel ??
      [options.title, options.caption].filter(Boolean).join(', ')

    if (label) AccessibilityInfo.announceForAccessibility(label)

    entry.announced = true
  }, [entry, ready, options])

  const pan = Gesture.Pan()
    .enabled(ready)
    .activeOffsetX([-12, 12])
    .failOffsetY([-10, 10])
    .runOnJS(true)
    .onUpdate((event) => horizontal.setValue(event.translationX))
    .onEnd((event) => {
      if (Math.abs(event.translationX) > 64 || Math.abs(event.velocityX) > 800)
        store.close(id, 'swipe')
    })
    .onFinalize(() => {
      Animated.timing(horizontal, {
        toValue: 0,
        duration: transition,
        useNativeDriver: true,
      }).start()
    })

  return (
    <View
      pointerEvents='box-none'
      style={[styles.container(position), isHidden && styles.isHidden]}
      onLayout={(event) => onHeight(event.nativeEvent.layout.height)}
    >
      <View
        pointerEvents='box-none'
        style={styles.inset(position, Math.max(depth, 0))}
      >
        {stack
          .slice(1, maxVisible)
          .reverse()
          .map((item, i) => {
            const level = depth - i

            return (
              <View
                accessible={false}
                key={item.id}
                pointerEvents='none'
                style={[
                  cardStyles.card(item.options.severity ?? 'info'),
                  styles.layer(direction, level),
                ]}
              />
            )
          })}
        <GestureDetector gesture={pan}>
          <Animated.View
            accessibilityElementsHidden={!ready}
            importantForAccessibility={ready ? 'auto' : 'no-hide-descendants'}
            pointerEvents={ready ? 'auto' : 'none'}
            style={{
              opacity: progress,
              transform: [
                { translateX: horizontal },
                {
                  translateY: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-24 * direction, 0],
                  }),
                },
              ],
            }}
          >
            <Toast
              {...content}
              {...(showTimer ? { remainingMs: remaining } : { Icon })}
              onClose={closable ? () => store.close(id, 'close') : undefined}
            />
          </Animated.View>
        </GestureDetector>
      </View>
    </View>
  )
}

const styles = StyleSheet.create(({ components: { toast } }) => ({
  container: (position: ToastPosition) => ({
    position: 'absolute',
    alignSelf: 'center',
    width: '100%',
    maxWidth: toast.root.width,
    [position]: 0,
  }),
  isHidden: { opacity: 0 },
  inset: (position: ToastPosition, depth: number) => ({
    marginBottom: position === 'top' ? 14 * depth : 0,
    marginTop: position === 'bottom' ? 14 * depth : 0,
  }),
  layer: (direction: number, level: number) => ({
    position: 'absolute',
    start: 0,
    end: 0,
    top: 0,
    bottom: 0,
    transform: [
      { translateY: direction * 14 * level },
      { scaleX: 1 - level * 0.04 },
    ],
  }),
}))
