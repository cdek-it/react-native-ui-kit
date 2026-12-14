import { useArgs } from '@storybook/preview-api'
import type { StoryObj } from '@storybook/react'
import { useCallback, useEffect, useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import {
  getInputLabelProps,
  type InputLabelStoryArgs,
  type InputStoryMeta,
} from '../../../../../.storybook/inputLabelControls'
import { overviewParameters } from '../../../../../.storybook/overviewPreset'

import { Body } from '../../../Typography'
import { InputText, type InputTextProps } from '../InputText'

import inputTextMeta from './InputText.stories'
import { InputTextMaskedOverview } from './InputTextMaskedOverview'
import { MaskedControl, phoneMask } from './MaskedControl'

type StoryArgs = InputLabelStoryArgs<InputTextProps> & { mask: string }

const meta = {
  ...inputTextMeta,
  title: 'Form Input/Input Text With Mask',
  tags: ['version:2.0', 'design:pending'],
  args: {
    ...inputTextMeta.args,
    labelText: 'Значение',
    placeholder: 'Введите значение',
    caption: '',
    mask: phoneMask,
  },
  argTypes: {
    ...inputTextMeta.argTypes,
    mask: {
      control: 'radio',
      options: [phoneMask, '[00]/[00]/[0000]', '[000]-[000]'],
      description:
        'Параметр примера для стороннего MaskedTextInput; не свойство InputText.',
    },
  },
  parameters: {
    ...inputTextMeta.parameters,
    controls: {
      include: [...inputTextMeta.parameters.controls.include, 'mask'],
    },
    docs: {
      description: {
        component:
          'Маска подключена через renderTextInput. Ниже отображаются formatted и extracted из события маски. После изменения value или mask в Controls результаты доступны при следующем вводе.',
      },
    },
  },
} satisfies InputStoryMeta<InputTextProps, StoryArgs>

export default meta

const MaskedStory = {
  name: 'Input Text With Mask',
  render: (args: StoryArgs) => {
    const {
      labelMode,
      labelText,
      labelInfo,
      mask,
      onChangeText: onChangeTextAction,
      ...props
    } = args
    const labelProps = getInputLabelProps({ labelMode, labelText, labelInfo })
    const [, updateArgs] = useArgs()
    const [value, setValue] = useState(props.value)
    const [maskResult, setMaskResult] = useState<{
      mask: string
      formatted: string
      extracted: string
    }>()

    useEffect(() => setValue(props.value), [props.value])

    const result = value
      ? maskResult?.mask === mask && maskResult.formatted === value
        ? maskResult
        : undefined
      : { formatted: '', extracted: '' }

    const onChangeText = useCallback(
      (nextValue: string) => {
        setValue(nextValue)
        updateArgs({ value: nextValue })
        onChangeTextAction?.(nextValue)
      },
      [onChangeTextAction, updateArgs]
    )

    return (
      <View style={styles.example}>
        <InputText
          {...props}
          {...labelProps}
          keyboardType='phone-pad'
          renderTextInput={(inputProps) => (
            <MaskedControl
              {...inputProps}
              mask={mask}
              onMaskResult={(formatted, extracted) =>
                setMaskResult({ mask, formatted, extracted })
              }
            />
          )}
          value={value}
          onChangeText={onChangeText}
        />
        <View style={styles.values}>
          <Body size='base'>
            Форматированный текст: {result ? `"${result.formatted}"` : '—'}
          </Body>
          <Body size='base'>
            Извлечённый текст: {result ? `"${result.extracted}"` : '—'}
          </Body>
        </View>
      </View>
    )
  },
} satisfies StoryObj<StoryArgs>

export { MaskedStory as Masked }

export const Overview: StoryObj<StoryArgs> = {
  parameters: overviewParameters,
  render: () => <InputTextMaskedOverview />,
}

const styles = StyleSheet.create(({ semantic }) => ({
  example: { gap: semantic.dimension.space[200] },
  values: { gap: semantic.dimension.space[100] },
}))
