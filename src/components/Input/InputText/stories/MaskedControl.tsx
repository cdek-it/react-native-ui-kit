import {
  createContext,
  type Ref,
  useContext,
  useImperativeHandle,
  useRef,
} from 'react'
import { TextInput, type TextInputProps } from 'react-native'
import { MaskedTextInput } from 'react-native-advanced-input-mask'

import type { RenderTextInputArgs } from '../../core/types'

export const phoneMask = '+7 ([000]) [000]-[00]-[00]'

const NativeInputRefContext = createContext<Ref<TextInput>>(null)

const NativeInput = ({
  ref: maskedRef,
  ...props
}: TextInputProps & { readonly ref?: Ref<TextInput> }) => {
  const inputRef = useContext(NativeInputRefContext)
  const nativeRef = useRef<TextInput>(null)

  // У MaskedTextInput свой ограниченный ref; InputText сохраняет нативный TextInput.
  useImperativeHandle<TextInput | null, TextInput | null>(
    inputRef,
    () => nativeRef.current
  )
  useImperativeHandle<TextInput | null, TextInput | null>(
    maskedRef,
    () => nativeRef.current
  )

  return <TextInput {...props} ref={nativeRef} />
}

export const MaskedControl = ({
  inputRef,
  onChangeText,
  onMaskResult,
  ...props
}: RenderTextInputArgs & {
  readonly mask: string
  readonly onMaskResult?: (formatted: string, extracted: string) => void
}) => (
  <NativeInputRefContext.Provider value={inputRef}>
    <MaskedTextInput
      {...props}
      autocomplete={false}
      autocompleteOnFocus={false}
      renderTextInputComponent={NativeInput}
      onChangeText={(formatted, extracted) => {
        onMaskResult?.(formatted, extracted)
        onChangeText?.(formatted)
      }}
    />
  </NativeInputRefContext.Provider>
)
