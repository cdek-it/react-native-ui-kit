import type { Meta, StoryObj } from '@storybook/react'
import { IconUser } from '@tabler/icons-react-native'
import { useEffect } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import { Badge } from '../Badge'
import { Body } from '../Typography'

import { TabsOverview } from './stories/TabsOverview'

import { Tabs, TabPanel, type TabsProps } from '.'

type StoryArgs = TabsProps & {
  showIcon: boolean
  showBadge: boolean
  longLabels: boolean
  customSpacing: boolean
  manyTabs: boolean
}

const meta: Meta<StoryArgs> = {
  title: 'Panel/Tabs',
  tags: ['version:2.0', 'design:pending'],
  component: Tabs,
  args: {
    onChange: action('onChange'),
    activeIndex: 0,
    layout: 'equal',
    scrollable: true,
    showNavButtons: false,
    disabled: false,
    showIcon: false,
    showBadge: false,
    longLabels: false,
    customSpacing: false,
    manyTabs: false,
    items: [
      { key: 'active', label: 'Активные', testID: 'ActiveOrdersTabButton' },
      {
        key: 'archive',
        label: 'Завершённые',
        testID: 'ArchiveOrdersTabButton',
      },
    ],
  },
  argTypes: {
    activeIndex: { control: { type: 'number', min: 0, max: 5, step: 1 } },
    layout: { control: 'radio', options: ['content', 'equal'] },
    scrollable: { control: 'boolean' },
    minTabWidth: {
      description: 'Дополнительная нижняя граница для equal с прокруткой',
      control: { type: 'number', min: 0 },
      if: { arg: 'layout', eq: 'equal' },
    },
    showNavButtons: { control: 'boolean', if: { arg: 'scrollable' } },
    disabled: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    showBadge: { control: 'boolean' },
    longLabels: { control: 'boolean' },
    customSpacing: { control: 'boolean' },
    manyTabs: { control: 'boolean' },
  },
  parameters: {
    layout: 'fullscreen',
    controls: {
      include: [
        'theme',
        'activeIndex',
        'layout',
        'scrollable',
        'minTabWidth',
        'showNavButtons',
        'disabled',
        'showIcon',
        'showBadge',
        'longLabels',
        'customSpacing',
        'manyTabs',
      ],
    },
  },
}
export default meta

type Story = StoryObj<StoryArgs>

export const Overview: Story = {
  parameters: { controls: { include: ['theme'] } },
  render: () => <TabsOverview />,
}

const TabsStory: Story = {
  render: ({
    items,
    activeIndex,
    onChange,
    showIcon,
    showBadge,
    longLabels,
    customSpacing,
    manyTabs,
    tabStyle,
    contentContainerStyle,
    ...props
  }) => {
    const [, updateArgs] = useArgs<StoryArgs>()
    const exampleItems = manyTabs
      ? [
          ...items,
          { key: 'returns', label: 'Возвраты' },
          { key: 'drafts', label: 'Черновики' },
          { key: 'documents', label: 'Документы' },
          { key: 'payments', label: 'Платежи' },
        ]
      : items

    useEffect(() => {
      if (activeIndex >= exampleItems.length) updateArgs({ activeIndex: 0 })
    }, [activeIndex, exampleItems.length, updateArgs])

    return (
      <View style={styles.example}>
        <Tabs
          {...props}
          activeIndex={activeIndex}
          contentContainerStyle={[
            styles.listInsets,
            contentContainerStyle,
            customSpacing && styles.customList,
          ]}
          items={exampleItems.map((item, index) => {
            const label = longLabels
              ? `${item.label} заказы с доставкой до двери`
              : item.label
            const count = index === 0 ? '12' : '3'

            return {
              ...item,
              label,
              accessibilityLabel:
                item.accessibilityLabel ??
                (showBadge ? `${label}, ${count}` : undefined),
              Icon: showIcon ? IconUser : undefined,
              badge: showBadge ? <Badge>{count}</Badge> : undefined,
            }
          })}
          tabStyle={[tabStyle, customSpacing && styles.customTab]}
          onChange={(index) => {
            updateArgs({ activeIndex: index })
            onChange?.(index)
          }}
        />
        {exampleItems.map((item, index) => (
          <TabPanel
            activeIndex={activeIndex}
            index={index}
            key={item.key}
            style={[styles.panel, customSpacing && styles.customPanel]}
          >
            <Body>{item.label} заказы</Body>
          </TabPanel>
        ))}
      </View>
    )
  },
}

export { TabsStory as Tabs }

const styles = StyleSheet.create(({ semantic }) => ({
  example: { gap: semantic.dimension.space[50] },
  listInsets: { paddingHorizontal: semantic.dimension.space[400] },
  panel: { marginHorizontal: semantic.dimension.space[400] },
  customTab: {
    minHeight: 0,
    padding: semantic.dimension.space[200],
    marginInline: semantic.dimension.space[50],
  },
  customPanel: { padding: semantic.dimension.space[600] },
  customList: {
    paddingHorizontal: semantic.dimension.space[600],
    columnGap: semantic.dimension.space[200],
  },
}))
