import type { Meta, StoryObj } from '@storybook/react'
import { View } from 'react-native'

import { Menu } from '..'
import {
  overviewParameters,
  overviewStyles,
} from '../../../../.storybook/overviewPreset'
import { Body } from '../../Typography'

import { SectionItems, SortGroups } from './MenuExamples'
import { MenuOverview } from './MenuOverview'

const meta: Meta<typeof Menu> = {
  title: 'Menu/Menu',
  component: Menu,
  tags: ['version:2.0', 'design:pending'],
}

export default meta

export const Overview: StoryObj<typeof Menu> = {
  parameters: overviewParameters,
  render: () => <MenuOverview />,
}

const contents = { MenuItem: <SectionItems />, MenuItemGroup: <SortGroups /> }

const MenuStory: StoryObj<{ children: keyof typeof contents }> = {
  args: { children: 'MenuItem' },
  argTypes: { children: { control: 'radio', options: Object.keys(contents) } },
  parameters: { controls: { include: ['children', 'theme'] } },
  render: ({ children }) => (
    <View style={overviewStyles.section}>
      <Menu>{contents[children]}</Menu>
      <Body paragraph size='base' style={overviewStyles.note}>
        Menu задаёт общую рамку и отступы. Внутри можно сочетать отдельные
        пункты и группы.
      </Body>
    </View>
  ),
}

export { MenuStory as Menu }
