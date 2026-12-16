import type { Meta, StoryObj } from '@storybook/react'
import { action } from 'storybook/actions'

import { overviewParameters } from '../../../../.storybook/overviewPreset'

import { RadioButton, type RadioButtonProps } from '../RadioButton'

import { RadioButtonOverview } from './RadioButtonOverview'

const meta: Meta<RadioButtonProps> = {
  title: 'Form/RadioButton',
  tags: ['version:2.0'],
  component: RadioButton,
  args: { onPress: action('onPress') },
}

export default meta

type Story = StoryObj<RadioButtonProps>

export const Overview: Story = {
  tags: ['design:pending'],
  parameters: overviewParameters,
  render: ({ onPress }) => <RadioButtonOverview onPress={onPress} />,
}
