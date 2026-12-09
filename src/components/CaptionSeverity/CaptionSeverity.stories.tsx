import type { Meta, StoryObj } from '@storybook/react'

import { CaptionSeverity } from './CaptionSeverity'

const meta: Meta<typeof CaptionSeverity> = {
  title: 'Typography/CaptionSeverity',
  tags: ['version:2.0', 'design:pending'],
  component: CaptionSeverity,
  args: {
    children: 'Срок доставки может измениться',
    variant: 'base',
    showIcon: false,
  },
  argTypes: {
    children: { control: 'text' },
    variant: {
      control: 'radio',
      options: ['base', 'success', 'warning', 'danger', 'info'],
    },
    showIcon: { control: 'boolean' },
  },
  parameters: { controls: { include: ['children', 'variant', 'showIcon'] } },
  render: (args) => <CaptionSeverity {...args} />,
}

export default meta

type Story = StoryObj<typeof meta>

const CaptionSeverityStory: Story = { name: 'CaptionSeverity' }

export { CaptionSeverityStory as CaptionSeverity }
