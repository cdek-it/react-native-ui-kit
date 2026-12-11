import { useArgs } from '@storybook/preview-api'
import type { Meta, StoryObj } from '@storybook/react'

import { overviewParameters } from '../../../../.storybook/overviewPreset'

import {
  captionArgs,
  captionArgTypes,
  getCaptionStoryProps,
  type CaptionStoryArgs,
} from '../../CaptionSeverity/stories/captionControls'

import { ToggleSwitch } from '../ToggleSwitch'
import type { ToggleSwitchProps } from '../types'

import { ToggleSwitchLoadingComparison } from './ToggleSwitchLoadingComparison'
import { ToggleSwitchOverview } from './ToggleSwitchOverview'

type StoryArgs = Omit<ToggleSwitchProps, 'caption'> & CaptionStoryArgs

const meta: Meta<StoryArgs> = {
  title: 'Form/ToggleSwitch',
  tags: ['version:2.0', 'design:pending'],
  component: ToggleSwitch,
  args: {
    checked: false,
    disabled: false,
    danger: false,
    label: 'Уведомления',
    ...captionArgs,
    'caption.text': 'Сообщать об изменении статуса заказа',
  },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    danger: { control: 'boolean' },
    label: { control: 'text' },
    ...captionArgTypes,
    onCheckedChange: { action: 'onCheckedChange' },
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
      <ToggleSwitch
        {...props}
        accessibilityHint={
          props.accessibilityHint ?? (label ? captionHint : undefined)
        }
        accessibilityLabel={label ? undefined : 'Уведомления'}
        caption={caption}
        label={label || undefined}
        onCheckedChange={(checked) => {
          props.onCheckedChange?.(checked)
          updateArgs({ checked })
        }}
      />
    )
  },
}

export default meta

type Story = StoryObj<StoryArgs>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => <ToggleSwitchOverview />,
}

export const LoadingComparison: Story = {
  name: 'Сравнение загрузки',
  args: { checked: true },
  parameters: { ...overviewParameters, controls: { include: ['checked'] } },
  render: ({ checked }) => <ToggleSwitchLoadingComparison checked={checked} />,
}

const ToggleSwitchStory: Story = {}

export { ToggleSwitchStory as ToggleSwitch }
