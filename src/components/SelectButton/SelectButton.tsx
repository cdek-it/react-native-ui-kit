import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  type AccessibilityProps,
  type LayoutChangeEvent,
  type LayoutRectangle,
  type StyleProp,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native'
import Animated, {
  Easing,
  interpolate,
  type SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'

import { StyleSheet } from 'react-native-unistyles'
import { scheduleOnRN } from 'react-native-worklets'

import {
  SelectButtonItem,
  type SelectButtonItemProps,
} from './SelectButtonItem'

const DEFAULT_ANIMATION_DURATION = 200 // ms

interface SelectButtonBaseProps
  extends AccessibilityProps, Pick<ViewProps, 'testID'> {
  /** Минимум два сегмента. Для сегмента без текста задайте accessibilityLabel. */
  buttons: Array<
    Pick<
      SelectButtonItemProps,
      'accessibilityLabel' | 'label' | 'showIcon' | 'Icon'
    > & { key: string }
  >

  /** Блокирует всю группу и скрывает выделение, сохраняя выбор. */
  disabled?: boolean

  /** Передаёт индекс нажатого сегмента, в том числе при повторном нажатии. */
  onPress?: (index: number) => void

  /**
   * Выбор размера элемента
   * @default 'base'
   */
  size?: 'small' | 'base' | 'large' | 'xlarge'

  /** Дополнительная стилизация для контейнера компонента */
  style?: StyleProp<ViewStyle>
}

/**
 * `position` имеет приоритет над `selectedIndex`, а `selectedIndex` — над
 * `initialIndex`. Одновременная передача сохранена для обратной совместимости.
 */
export interface SelectButtonProps extends SelectButtonBaseProps {
  /** Индекс выбранной кнопки при первом рендере */
  initialIndex?: number

  /** Индекс выбранной кнопки в контролируемом режиме */
  selectedIndex?: number

  /** Значение позиции для синхронизации с внешней анимацией */
  position?: SharedValue<number>
}

interface UncontrolledSelectButtonModeProps {
  /** Индекс выбранной кнопки при первом рендере */
  initialIndex?: number
  selectedIndex?: never
  position?: never
}

interface ControlledSelectButtonModeProps {
  initialIndex?: never

  /**
   * Индекс выбранной кнопки 0...n-1, где n — количество кнопок.
   * При изменении анимирует внутреннее значение позиции.
   */
  selectedIndex: number
  position?: never
}

interface AnimatedSelectButtonModeProps {
  initialIndex?: never
  selectedIndex?: never

  /**
   * Анимированное значение 0...n-1, где n - это количество кнопок.
   * Используется для синхронизации с внешней анимацией.
   */
  position: SharedValue<number>
}

type StrictSelectButtonProps = SelectButtonBaseProps &
  (
    | UncontrolledSelectButtonModeProps
    | ControlledSelectButtonModeProps
    | AnimatedSelectButtonModeProps
  )

// TODO(next major): экспортировать StrictSelectButtonProps как SelectButtonProps, после миграции удалить адаптер и тесты
const normalizeSelectButtonProps = ({
  initialIndex,
  position,
  selectedIndex,
  ...baseProps
}: SelectButtonProps): StrictSelectButtonProps => {
  if (position !== undefined) {
    return { ...baseProps, position }
  }

  if (selectedIndex !== undefined) {
    return { ...baseProps, selectedIndex }
  }

  return { ...baseProps, initialIndex }
}

const SelectButtonStrict = memo<StrictSelectButtonProps>(
  ({
    buttons,
    disabled,
    initialIndex: initialIndexProp,
    onPress: onPressProp,
    selectedIndex,
    size,
    style,
    testID,
    position: positionProp,
    ...rest
  }) => {
    const buttonsLayoutListRef = useRef<LayoutRectangle[]>([])
    const buttonsLayoutList = useSharedValue<LayoutRectangle[]>([])
    const [frameKey, setFrameKey] = useState(Date.now())

    const initialIndex = useMemo(
      () =>
        initialIndexProp && initialIndexProp < buttons.length
          ? initialIndexProp
          : 0,
      [buttons.length, initialIndexProp]
    )

    const onButtonLayout = useCallback(
      (index: number, event: LayoutChangeEvent) => {
        buttonsLayoutListRef.current[index] = event.nativeEvent.layout

        if (buttonsLayoutListRef.current.length === buttons.length) {
          buttonsLayoutList.value = [...buttonsLayoutListRef.current]
        }
      },
      [buttons.length, buttonsLayoutList]
    )

    useAnimatedReaction(
      () => buttonsLayoutList.value,
      (layoutList, previous) => {
        if (layoutList !== previous) {
          scheduleOnRN(setFrameKey, Date.now())
        }
      }
    )

    const positionInner = useSharedValue(selectedIndex ?? initialIndex)
    const position = useMemo(
      () => positionProp || positionInner,
      [positionInner, positionProp]
    )

    useEffect(() => {
      if (selectedIndex === undefined) {
        return
      }

      positionInner.value = withTiming(selectedIndex, {
        duration: DEFAULT_ANIMATION_DURATION,
        easing: Easing.linear,
      })
    }, [positionInner, selectedIndex])

    const animationInputRange = useMemo(
      () => buttons.map((_, index) => index),
      [buttons]
    )

    const framePositionStyle = useAnimatedStyle(() => {
      const left = interpolate(
        position.value,
        animationInputRange,
        animationInputRange.map(
          (index) => buttonsLayoutList.value[index]?.x ?? 0
        )
      )
      const width = interpolate(
        position.value,
        animationInputRange,
        animationInputRange.map(
          (index) => buttonsLayoutList.value[index]?.width ?? 0
        )
      )

      return { left, width }
    })

    const isUncontrolledComponent =
      positionProp === undefined && selectedIndex === undefined
    const onPress = useCallback(
      (index: number) => {
        if (isUncontrolledComponent) {
          positionInner.value = withTiming(index, {
            duration: DEFAULT_ANIMATION_DURATION,
            easing: Easing.linear,
          })
        }

        onPressProp?.(index)
      },
      [isUncontrolledComponent, onPressProp, positionInner]
    )

    return (
      <View
        collapsable={false}
        style={[styles.container, style]}
        testID={testID}
        {...rest}
      >
        {buttons.map(
          ({ accessibilityLabel, label, Icon, key, showIcon }, index) => (
            <SelectButtonItem
              Icon={Icon}
              accessibilityLabel={accessibilityLabel}
              disabled={disabled}
              index={index}
              key={key}
              label={label}
              position={position}
              showIcon={showIcon}
              size={size}
              testID={`SelectButton_SelectButtonItem_${index}`}
              onLayout={(event) => onButtonLayout(index, event)}
              onPress={() => onPress(index)}
            />
          )
        )}

        {!disabled && (
          <Animated.View
            key={frameKey}
            pointerEvents='none'
            style={[styles.frame, framePositionStyle]}
            testID='SelectButton_AnimatedFrame'
          />
        )}
      </View>
    )
  }
)

/**
 * Выбор одного варианта из группы сегментов. По умолчанию выбран первый.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=24035-56
 */
export const SelectButton = memo<SelectButtonProps>((props) => (
  <SelectButtonStrict {...normalizeSelectButtonProps(props)} />
))

const styles = StyleSheet.create(({ components, semantic }) => ({
  container: {
    flexDirection: 'row',
    paddingHorizontal: components.selectbutton.extend.paddingX,
    paddingVertical: components.selectbutton.extend.paddingY,
    gap: components.selectbutton.extend.gap,
    borderRadius: components.selectbutton.root.borderRadius,
    backgroundColor: components.selectbutton.colorScheme.extend.background,
  },
  frame: {
    position: 'absolute',
    top: components.selectbutton.extend.paddingY,
    bottom: components.selectbutton.extend.paddingY,
    borderRadius: components.selectbutton.extend.ext.borderRadius,
    backgroundColor: components.selectbutton.extend.checkedBackground,
    borderWidth: semantic.dimension.borderWidth[100],
    borderColor: components.selectbutton.extend.checkedBorderColor,
    boxShadow: [
      {
        offsetX: semantic.dimension.size.none,
        offsetY: semantic.dimension.size.none,
        blurRadius: semantic.dimension.size[50],
        color: semantic.colorScheme.color.shadow.subtle,
      },
      {
        offsetX: semantic.dimension.size.none,
        offsetY: semantic.dimension.size[50],
        blurRadius: semantic.dimension.size[100],
        color: semantic.colorScheme.color.shadow.default,
      },
    ],
    zIndex: -1,
  },
}))
