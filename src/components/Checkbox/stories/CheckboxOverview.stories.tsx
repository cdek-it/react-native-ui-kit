import type { Meta, StoryObj } from '@storybook/react'
import { action } from 'storybook/actions'

import { overviewParameters } from '../../../../.storybook/overviewPreset'

import { Checkbox, type CheckboxProps } from '../Checkbox'

import { CheckboxOverview } from './CheckboxOverview'

const meta: Meta<CheckboxProps> = {
  title: 'Form/Checkbox',
  tags: ['version:2.0'],
  component: Checkbox,
  args: {
    onCheckedChange: action('onCheckedChange'),
    onPress: action('onPress'),
  },
}

export default meta

type Story = StoryObj<CheckboxProps>

export const Overview: Story = {
  tags: ['design:pending'],
  parameters: overviewParameters,
  render: ({ onCheckedChange, onPress }) => (
    <CheckboxOverview onCheckedChange={onCheckedChange} onPress={onPress} />
  ),
}
