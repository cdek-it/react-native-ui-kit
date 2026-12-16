import type { Meta, StoryObj } from '@storybook/react'
import { View } from 'react-native'

import { Menu, MenuItemGroup, type MenuItemGroupProps } from '..'
import { overviewStyles } from '../../../../.storybook/overviewPreset'
import { Body } from '../../Typography'

import { SortGroups } from './MenuExamples'

type StoryArgs = MenuItemGroupProps & { showTitle: boolean }

const meta: Meta<StoryArgs> = {
  title: 'Menu/Menu',
  component: MenuItemGroup,
  tags: ['version:2.0', 'design:pending'],
  args: { showTitle: true, title: 'Порядок', separator: true },
  argTypes: {
    showTitle: { control: 'boolean' },
    title: { control: 'text', if: { arg: 'showTitle' } },
    separator: { control: 'boolean' },
  },
  parameters: {
    controls: { include: ['showTitle', 'title', 'separator', 'theme'] },
  },
}

export default meta

const MenuItemGroupStory: StoryObj<StoryArgs> = {
  name: 'MenuItemGroup',
  render: ({ title, showTitle, separator }) => (
    <View style={overviewStyles.section}>
      <Menu>
        <SortGroups separator={separator} showTitle={showTitle} title={title} />
      </Menu>
      <Body paragraph size='base' style={overviewStyles.note}>
        Настройки в Controls относятся ко второй группе.
      </Body>
    </View>
  ),
}

export { MenuItemGroupStory as MenuItemGroup }
