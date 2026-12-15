import type { Meta, StoryObj } from '@storybook/react'
import {
  IconAlertTriangle,
  IconCheck,
  IconCircleCheck,
  IconCircleX,
  IconInfoCircle,
} from '@tabler/icons-react-native'

import { overviewParameters } from '@/storybook/overviewPreset'

import { Tag } from '../Tag'

import { TagOverview } from './TagOverview'

const icons = {
  IconCheck,
  IconCircleCheck,
  IconInfoCircle,
  IconAlertTriangle,
  IconCircleX,
  default: undefined,
}

const meta: Meta<typeof Tag> = {
  title: 'Misc/Tag',
  tags: ['version:2.0', 'design:pending'],
  component: Tag,
  args: { text: 'Tag', rounded: false, severity: 'primary', showIcon: true },
  argTypes: {
    text: { control: 'text' },
    rounded: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    severity: {
      control: 'radio',
      options: ['primary', 'info', 'success', 'warning', 'danger', 'secondary'],
    },
    Icon: { control: 'radio', options: Object.keys(icons), mapping: icons },
  },
}

export default meta

type Story = StoryObj<typeof Tag>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => <TagOverview />,
}

const TagStory: Story = {}

export { TagStory as Tag }
