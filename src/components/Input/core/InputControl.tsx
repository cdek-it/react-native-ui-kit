import { IconX } from '@tabler/icons-react-native'
import type { ReactNode } from 'react'
import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native'

import { useMakeTestId } from '../../../hooks/useMakeTestId'
import { useReduceMotion } from '../../../hooks/useReduceMotion'
import type { useInputTextController } from '../shared/useInputTextController'
import { usePlaceholderLayout } from '../shared/usePlaceholderLayout'

import { InputIconButton } from './InputIconButton'
import { InputTrailingContent } from './InputTrailingContent'
import { InputLabel } from './label/InputLabel'
import { useFloatingLabel } from './label/useFloatingLabel'
import { InputPlaceholder } from './placeholder/InputPlaceholder'
import { inputStrings } from './strings'
import { styles } from './styles'
import type {
  InputLabelProps,
  InputNativeProps,
  InputVisualVariant,
  RenderTextInputArgs,
} from './types'

type InputControlProps = Pick<
  InputNativeProps & InputLabelProps,
  | 'label'
  | 'required'
  | 'disabled'
  | 'clearable'
  | 'clearButtonAccessibilityLabel'
  | 'inputStyle'
  | 'renderTextInput'
> & {
  readonly controller: ReturnType<typeof useInputTextController>
  readonly fontScale: number
  readonly nativeProps: TextInputProps
  readonly isEditable: boolean
  readonly isStandalone: boolean
  readonly variant: InputVisualVariant
  readonly isDanger: boolean
  readonly testID: string
  readonly trailingAction?: ReactNode
}

const renderNativeInput = ({ inputRef, ...props }: RenderTextInputArgs) => (
  <TextInput {...props} ref={inputRef} />
)

const getNativeInputProps = (
  { 'aria-label': _ariaLabel, ...props }: TextInputProps,
  isStandalone: boolean,
  variant: InputVisualVariant
) => {
  if (isStandalone && variant !== 'floating' && !props.multiline) {
    props.lineBreakModeIOS ??= 'tail'
  }

  return props
}

// VoiceOver позволяет отключить hint, поэтому обязательность и ошибка входят в имя поля
const getAccessibilityLabel = ({
  nativeProps,
  label,
  required,
  isDanger,
}: Pick<
  InputControlProps,
  'nativeProps' | 'label' | 'required' | 'isDanger'
>) => {
  const name =
    nativeProps['aria-label'] ??
    nativeProps.accessibilityLabel ??
    label ??
    nativeProps.placeholder

  return required || isDanger
    ? [
        name,
        required ? inputStrings.requiredField : undefined,
        isDanger ? inputStrings.fieldError : undefined,
      ]
        .filter(Boolean)
        .join(', ')
    : name
}

export const InputControl = ({
  label,
  required,
  disabled,
  clearable,
  clearButtonAccessibilityLabel,
  inputStyle,
  renderTextInput,
  controller,
  fontScale,
  nativeProps,
  isEditable,
  isStandalone,
  variant,
  isDanger,
  testID,
  trailingAction,
}: InputControlProps) => {
  const { makeTestId } = useMakeTestId(testID)
  const filled = !!controller.value
  const isClearVisible = !!clearable && isEditable && filled
  const isFloating = variant === 'floating'
  const hasActions = isClearVisible || !!trailingAction
  const singleLine = !nativeProps.multiline
  const reduceMotion = useReduceMotion(
    isFloating || (singleLine && !!nativeProps.placeholder)
  )
  const placeholderLayout = usePlaceholderLayout(!isFloating && !singleLine)
  const floatingLabel = useFloatingLabel({
    focused: controller.isFocused,
    filled,
    singleLine,
    fontScale,
    reduceMotion,
  })
  const placeholderMetrics = isFloating
    ? floatingLabel.inputStyle
    : styles.regularInput(variant, isStandalone)
  const nativeInputMetrics = isFloating
    ? floatingLabel.inputStyle
    : styles.regularInput(variant, isStandalone, {
        singleLine,
        fontScale,
        overrides: StyleSheet.flatten(inputStyle),
      })
  const textOverrides = [
    disabled && styles.disabledText,
    hasActions && styles.inputWithActions,
    inputStyle,
  ]
  const textInputProps: RenderTextInputArgs = {
    ...getNativeInputProps(nativeProps, isStandalone, variant),
    'aria-disabled': disabled,
    accessibilityLabel: getAccessibilityLabel({
      nativeProps,
      label,
      required,
      isDanger,
    }),
    accessibilityState: { ...nativeProps.accessibilityState, disabled },
    editable: isEditable,
    readOnly: !isEditable,
    placeholder: '',
    testID,
    style: [styles.input, nativeInputMetrics, textOverrides],
    value: controller.value,
    inputRef: controller.inputRef,
    onFocus: controller.onFocus,
    onBlur: controller.onBlur,
    onChangeText: controller.onChangeText,
  }

  return (
    <View style={styles.control}>
      <View
        style={[
          styles.inputContainer,
          isFloating && styles.floatingInputContainer,
          { minHeight: placeholderLayout.minHeight },
        ]}
        onLayout={isFloating ? floatingLabel.onContainerLayout : undefined}
      >
        {isFloating && label ? (
          <InputLabel
            allowFontScaling={nativeProps.allowFontScaling}
            floating={floatingLabel}
            hasActions={hasActions}
            isDanger={isDanger}
            isRequired={required}
            isStandalone={isStandalone}
            label={label}
            maxFontSizeMultiplier={nativeProps.maxFontSizeMultiplier}
            testID={makeTestId('FloatingLabel')}
          />
        ) : null}
        <InputPlaceholder
          floatingStyle={
            isFloating ? floatingLabel.placeholderStyle : undefined
          }
          isDanger={isDanger}
          isFilled={filled}
          isFocused={controller.isFocused}
          isMotionReduced={reduceMotion}
          nativeProps={nativeProps}
          style={[styles.input, placeholderMetrics, textOverrides]}
          testID={makeTestId('Placeholder')}
          onLayout={placeholderLayout.onLayout}
        />
        {(renderTextInput ?? renderNativeInput)(textInputProps)}
      </View>
      {hasActions ? (
        <InputTrailingContent
          paddingRight={nativeInputMetrics.paddingHorizontal}
        >
          {isClearVisible ? (
            <InputIconButton
              accessibilityLabel={
                clearButtonAccessibilityLabel || inputStrings.clearButton
              }
              getIconColor={({ components }) => components.inputtext.root.color}
              icon={IconX}
              testID={makeTestId('ClearButton')}
              variant={variant}
              onPress={controller.clear}
            />
          ) : null}
          {trailingAction}
        </InputTrailingContent>
      ) : null}
    </View>
  )
}
