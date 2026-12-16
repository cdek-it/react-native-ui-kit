import type { Meta, StoryObj } from '@storybook/react'
import {
  IconBell,
  IconCheck,
  IconChevronRight,
  IconChevronsRight,
  IconPackage,
  IconUser,
} from '@tabler/icons-react-native'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import { MenuItem, type MenuItemProps } from '..'
import { Badge } from '../../Badge'

const icons = {
  none: undefined,
  IconUser,
  IconPackage,
  IconBell,
  IconChevronRight,
  IconChevronsRight,
  IconCheck,
}
const iconControl = { control: 'select', options: Object.keys(icons) } as const
const severities = [
  'none',
  'primary',
  'info',
  'success',
  'warning',
  'danger',
] as const

type StoryArgs = Omit<
  MenuItemProps,
  'Icon' | 'PrefixIcon' | 'SuffixIcon' | 'badgeSeverity' | 'extra'
> & {
  Icon: keyof typeof icons
  PrefixIcon: keyof typeof icons
  SuffixIcon: keyof typeof icons
  badgeSeverity: (typeof severities)[number]
  extra: 'none' | 'Badge'
}

const meta: Omit<Meta<StoryArgs>, 'component'> &
  Pick<Meta<typeof MenuItem>, 'component'> = {
  title: 'Menu/Menu',
  component: MenuItem,
  tags: ['version:2.0', 'design:pending'],
  args: {
    onPress: action('onPress'),
    title: 'Профиль',
    caption: 'Личные данные',
    selected: false,
    disabled: false,
    separator: false,
    Icon: 'IconUser',
    PrefixIcon: 'none',
    SuffixIcon: 'IconChevronRight',
    badgeSeverity: 'none',
    extra: 'none',
  },
  argTypes: {
    title: { control: 'text' },
    caption: { control: 'text' },
    selected: { control: 'boolean' },
    disabled: { control: 'boolean' },
    separator: { control: 'boolean' },
    Icon: iconControl,
    badgeSeverity: {
      if: { arg: 'Icon', neq: 'none' },
      control: 'select',
      options: severities,
    },
    PrefixIcon: iconControl,
    SuffixIcon: iconControl,
    extra: { control: 'select', options: ['none', 'Badge'] },
  },
}

export default meta

type Story = StoryObj<StoryArgs>

const MenuItemStory: Story = {
  name: 'MenuItem',
  render: ({
    Icon,
    PrefixIcon,
    SuffixIcon,
    badgeSeverity,
    extra,
    onPress,
    ...args
  }) => {
    const [, updateArgs] = useArgs<StoryArgs>()

    return (
      <MenuItem
        {...args}
        Icon={icons[Icon]}
        PrefixIcon={icons[PrefixIcon]}
        SuffixIcon={icons[SuffixIcon]}
        badgeSeverity={badgeSeverity === 'none' ? undefined : badgeSeverity}
        extra={extra === 'Badge' ? <Badge severity='info'>3</Badge> : undefined}
        onPress={() => {
          onPress?.()
          updateArgs({ selected: true })
        }}
      />
    )
  },
}

export { MenuItemStory as MenuItem }
