import { IconInfoCircle } from '@tabler/icons-react-native'
import { Pressable, Text, View, type TextInputProps } from 'react-native'
import Animated from 'react-native-reanimated'

import { SvgUniversal } from '../../../../utils/SvgUniversal'

import { useInputFontScale } from '../../shared/useInputFontScale'
import { inputStrings } from '../strings'
import { styles as fieldStyles } from '../styles'
import type { InputLabelInfo } from '../types'

import { styles } from './styles'
import type { useFloatingLabel } from './useFloatingLabel'

interface InputLabelProps extends Pick<
  TextInputProps,
  'allowFontScaling' | 'maxFontSizeMultiplier'
> {
  readonly label: string
  readonly isStandalone: boolean
  readonly labelInfo?: InputLabelInfo
  readonly disabled?: boolean
  readonly isRequired?: boolean
  readonly isDanger?: boolean
  readonly floating?: ReturnType<typeof useFloatingLabel>
  readonly hasActions?: boolean
  readonly infoTestID?: string
  readonly testID?: string
}

export const InputLabel = ({
  label,
  isStandalone,
  labelInfo,
  disabled = false,
  isRequired,
  isDanger = false,
  floating,
  hasActions = false,
  infoTestID,
  testID,
  ...textProps
}: InputLabelProps) => {
  const fontScale = useInputFontScale(textProps)
  const content = (
    <>
      {floating ? (
        <>
          {isRequired ? (
            <Text
              {...textProps}
              accessibilityElementsHidden
              accessible={false}
              importantForAccessibility='no-hide-descendants'
              pointerEvents='none'
              style={[styles.floatText(isDanger, true), floating.textStyle]}
            >
              *
            </Text>
          ) : null}
          <Text
            {...textProps}
            accessibilityElementsHidden
            accessible={false}
            ellipsizeMode='tail'
            importantForAccessibility='no-hide-descendants'
            numberOfLines={1}
            pointerEvents='none'
            style={[styles.floatText(isDanger), floating.textStyle]}
          >
            {label}
          </Text>
        </>
      ) : (
        <>
          {isRequired ? (
            <Text
              key={`Required${fontScale}`}
              {...textProps}
              accessibilityElementsHidden
              accessible={false}
              importantForAccessibility='no-hide-descendants'
              pointerEvents='none'
              style={[styles.label(isStandalone, true), styles.required]}
            >
              *
            </Text>
          ) : null}
          <Text
            // Native Text сохраняет старые метрики строки после смены Dynamic Type
            key={`Label${fontScale}`}
            {...textProps}
            accessibilityElementsHidden
            accessible={false}
            importantForAccessibility='no-hide-descendants'
            pointerEvents='none'
            style={styles.label(isStandalone)}
          >
            {label}
          </Text>
        </>
      )}
      {labelInfo ? (
        <View
          collapsable={false}
          ref={labelInfo.iconRef}
          style={[styles.labelInfo, isStandalone && styles.compactLabelInfo]}
        >
          <SvgUniversal
            accessible={false}
            source={IconInfoCircle}
            uniProps={({ semantic }) => ({
              width: semantic.dimension.size[400],
              height: semantic.dimension.size[400],
              color: semantic.colorScheme.color.fg.default,
            })}
          />
        </View>
      ) : null}
    </>
  )

  if (floating) {
    return (
      <Animated.View
        pointerEvents='box-none'
        style={[
          styles.floatLabel,
          {
            left: floating.inputStyle.paddingHorizontal,
            right: hasActions
              ? fieldStyles.inputWithActions.paddingRight
              : floating.inputStyle.paddingHorizontal,
          },
          floating.containerStyle,
        ]}
        testID={testID}
      >
        {content}
      </Animated.View>
    )
  }

  if (labelInfo) {
    return (
      <Pressable
        accessible
        accessibilityLabel={`${label}. ${labelInfo.accessibilityLabel ?? inputStrings.labelInfoButton}`}
        accessibilityRole='button'
        accessibilityState={{ disabled }}
        disabled={disabled}
        style={styles.labelRow}
        testID={infoTestID}
        onPress={labelInfo.onPress}
      >
        {content}
      </Pressable>
    )
  }

  return (
    <View
      accessibilityElementsHidden
      accessible={false}
      importantForAccessibility='no-hide-descendants'
      style={styles.labelRow}
      testID={testID}
    >
      {content}
    </View>
  )
}
