import type { Meta, StoryObj } from '@storybook/react'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import {
  captionArgs,
  captionArgTypes,
  getCaptionStoryProps,
  type CaptionStoryArgs,
} from '../../CaptionSeverity/stories/captionControls'

import { Checkbox, type CheckboxProps } from '../Checkbox'

type StoryArgs = Omit<CheckboxProps, 'caption'> & CaptionStoryArgs

const meta: Meta<StoryArgs> = {
  title: 'Form/Checkbox',
  tags: ['version:2.0', 'design:pending'],
  component: Checkbox,
  args: {
    onCheckedChange: action('onCheckedChange'),
    onPress: action('onPress'),
    checked: false,
    indeterminate: false,
    disabled: false,
    danger: false,
    label: 'Получать уведомления',
    ...captionArgs,
    'caption.text': 'Сообщать об изменении статуса заказа',
  },
  argTypes: {
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    danger: { control: 'boolean' },
    label: { control: 'text' },
    ...captionArgTypes,
  },
  parameters: {
    controls: {
      include: [
        'checked',
        'indeterminate',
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
      <Checkbox
        {...props}
        accessibilityHint={props.accessibilityHint ?? captionHint}
        accessibilityLabel={label ? undefined : 'Получать уведомления'}
        caption={caption}
        label={label || undefined}
        onCheckedChange={(checked) => {
          props.onCheckedChange?.(checked)
          updateArgs({ checked, indeterminate: false })
        }}
      />
    )
  },
}

export default meta

type Story = StoryObj<StoryArgs>

const CheckboxStory: Story = {}

export { CheckboxStory as Checkbox }
