import type { Meta, StoryObj } from '@storybook/react'
import { IconArrowDownRight, IconUser } from '@tabler/icons-react-native'

import { ToggleButton } from './ToggleButton'

const svgIcons = { IconArrowDownRight, IconUser, none: undefined }

const imageIcons = { hotels: require('./hotels.png'), none: undefined }

const meta: Meta<typeof ToggleButton> = {
  title: 'Form/ToggleButton',
  component: ToggleButton,
  args: {
    accessibilityLabel: 'Переключить фильтр',
    checked: false,
    disabled: false,
    iconOnly: false,
    iconPos: 'left',
    label: 'ButtonToggle',
    size: 'base',
    Icon: IconArrowDownRight,
    Image: undefined,
  },
  argTypes: {
    iconPos: {
      control: 'radio',
      options: ['left', 'right', 'null'],
      mapping: { null: null },
    },
    size: { control: 'radio', options: ['xlarge', 'large', 'base', 'small'] },
    Icon: {
      control: 'radio',
      options: Object.keys(svgIcons),
      mapping: svgIcons,
    },
    Image: {
      control: 'radio',
      options: Object.keys(imageIcons),
      mapping: imageIcons,
    },
    onPress: { action: 'onPress' },
  },
}

export default meta

type Story = StoryObj<typeof ToggleButton>

const ToggleButtonStory: Story = {}

export { ToggleButtonStory as ToggleButton }
