import { useEffect, useEffectEvent } from 'react'
import { I18nManager, View } from 'react-native'
import Animated, {
  cancelAnimation,
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { StyleSheet } from 'react-native-unistyles'

import { type MessageSeverity, severityKey } from '../constants'
import { TimerTestId } from '../testIds'

interface TimerProps {
  readonly countFrom: number
  readonly onFinish?: () => void
  readonly severity?: MessageSeverity
}

export const Timer = ({
  countFrom,
  onFinish,
  severity = 'info',
}: TimerProps) => {
  const reduceMotion = useReducedMotion()
  const remaining = useSharedValue(1)
  const finish = useEffectEvent(() => onFinish?.())
  const progress = useAnimatedStyle(() => ({
    transform: [{ scaleX: remaining.value }],
  }))

  useEffect(() => {
    const duration = countFrom * 1000
    remaining.value = 1
    // При Reduce Motion сохраняем отсчёт без плавного движения полосы.
    remaining.value = withTiming(0, {
      duration,
      easing: reduceMotion
        ? Easing.steps(Math.max(1, Math.floor(countFrom)), false)
        : Easing.linear,
      reduceMotion: reduceMotion ? ReduceMotion.Never : ReduceMotion.System,
    })
    const timeout = setTimeout(() => finish(), duration)

    return () => {
      clearTimeout(timeout)
      cancelAnimation(remaining)
    }
  }, [countFrom, reduceMotion, remaining])

  return (
    <View
      accessibilityElementsHidden
      accessible={false}
      importantForAccessibility='no-hide-descendants'
      pointerEvents='none'
      style={styles.clip}
      testID={TimerTestId.Container}
    >
      <View style={styles.track(severity)}>
        <Animated.View
          style={[styles.fill(severity), progress]}
          testID={TimerTestId.CurrentValue}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create(({ components: { message } }) => ({
  clip: {
    top: message.root.borderWidth,
    marginHorizontal: message.extend.extTimer.inset - message.root.borderWidth,
    height: message.extend.extTimer.height,
    overflow: 'hidden',
    borderTopLeftRadius: message.extend.extTimer.clipBorderRadius,
    borderTopRightRadius: message.extend.extTimer.clipBorderRadius,
  },
  track: (severity: MessageSeverity) => ({
    height: message.extend.extTimer.height * 2,
    borderRadius: message.extend.extTimer.trackBorderRadius,
    overflow: 'hidden',
    backgroundColor: message.extend.extTimer.track[severityKey[severity]],
  }),
  fill: (severity: MessageSeverity) => ({
    height: '100%',
    transformOrigin: I18nManager.isRTL ? 'right center' : 'left center',
    backgroundColor: message.extend.extTimer.fill[severityKey[severity]],
  }),
}))
