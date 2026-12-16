import type { Meta, StoryObj } from '@storybook/react'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import {
  captionArgs,
  captionArgTypes,
  getCaptionStoryProps,
  type CaptionStoryArgs,
} from '../../CaptionSeverity/stories/captionControls'

import { RadioButton, type RadioButtonProps } from '../RadioButton'

type StoryArgs = Omit<RadioButtonProps, 'caption'> & CaptionStoryArgs

const meta: Meta<StoryArgs> = {
  title: 'Form/RadioButton',
  tags: ['version:2.0', 'design:pending'],
  component: RadioButton,
  args: {
    onPress: action('onPress'),
    checked: false,
    disabled: false,
    danger: false,
    label: 'Курьером',
    ...captionArgs,
    'caption.text': 'Привезём заказ по указанному адресу',
  },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    danger: { control: 'boolean' },
    label: { control: 'text' },
    ...captionArgTypes,
  },
  parameters: {
    controls: {
      include: [
        'checked',
        'disabled',
        'danger',
        'label',
        ...Object.keys(captionArgTypes),
      ],
    },
  },
  render: ({ label, ...args }) => {
    const [, updateArgs] = useArgs<StoryArgs>()
    const { props, caption, captionHint } = getCaptionStoryProps(args)

    return (
      <RadioButton
        {...props}
        accessibilityHint={props.accessibilityHint ?? captionHint}
        accessibilityLabel={label ? undefined : 'Курьером'}
        caption={caption}
        label={label || undefined}
        onPress={(event) => {
          props.onPress?.(event)
          updateArgs({ checked: true })
        }}
      />
    )
  },
}

export default meta

type Story = StoryObj<StoryArgs>

const RadioButtonStory: Story = { name: 'RadioButton' }

export { RadioButtonStory as RadioButton }
