import { useArgs } from '@storybook/preview-api'
import type { Meta, StoryObj } from '@storybook/react'
import {
  IconArrowDownRight,
  IconStar,
  IconUser,
} from '@tabler/icons-react-native'

import { overviewParameters } from '../../../../.storybook/overviewPreset'

import { ToggleButton, type ToggleButtonProps } from '../ToggleButton'

import { ToggleButtonOverview } from './ToggleButtonOverview'

const svgIcons = { IconArrowDownRight, IconStar, IconUser, none: undefined }

const imageIcons = { hotels: require('../hotels.png'), none: undefined }

type StoryArgs = Omit<ToggleButtonProps, 'Icon' | 'Image'> & {
  readonly Icon: keyof typeof svgIcons
  readonly Image: keyof typeof imageIcons
}

const meta: Omit<Meta<StoryArgs>, 'component'> &
  Pick<Meta<typeof ToggleButton>, 'component'> = {
  title: 'Form/ToggleButton',
  tags: ['version:2.0', 'design:pending'],
  component: ToggleButton,
  args: {
    checked: false,
    disabled: false,
    iconOnly: false,
    iconPos: 'left',
    label: 'Избранное',
    size: 'base',
    Icon: 'IconStar',
    Image: 'none',
  },
  argTypes: {
    iconPos: {
      if: { arg: 'iconOnly', eq: false },
      control: 'radio',
      options: ['left', 'right', 'null'],
      mapping: { null: null },
    },
    size: { control: 'radio', options: ['xlarge', 'large', 'base', 'small'] },
    Icon: { control: 'radio', options: Object.keys(svgIcons) },
    Image: {
      if: { arg: 'Icon', eq: 'none' },
      control: 'radio',
      options: Object.keys(imageIcons),
    },
    onPress: { action: 'onPress' },
  },
}

export default meta

type Story = StoryObj<StoryArgs>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => <ToggleButtonOverview />,
}

const ToggleButtonStory: Story = {
  render: ({ checked, Icon, Image, onPress, ...args }) => {
    const [, updateArgs] = useArgs<StoryArgs>()

    return (
      <ToggleButton
        {...args}
        Icon={svgIcons[Icon]}
        Image={imageIcons[Image]}
        accessibilityLabel={args.accessibilityLabel ?? args.label}
        checked={checked}
        onPress={(...params) => {
          updateArgs({ checked: !checked })
          onPress?.(...params)
        }}
      />
    )
  },
}

export { ToggleButtonStory as ToggleButton }
