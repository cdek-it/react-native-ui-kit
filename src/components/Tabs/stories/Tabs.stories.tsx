import type { Meta, StoryObj } from '@storybook/react'
import { useEffect } from 'react'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import { Tabs, type TabsProps } from '..'
import { overviewParameters } from '../../../../.storybook/overviewPreset'

import {
  badgeArgs,
  badgeArgTypes,
  createBadge,
  type BadgeStoryArgs,
} from '../../Button/stories/badgeControls'

import { orderTabs, TabsExample } from './TabsExample'
import { TabsOverview } from './TabsOverview'

type StoryArgs = TabsProps &
  BadgeStoryArgs & {
    showIcon: boolean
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
    layout: 'content',
    scrollable: false,
    minTabWidth: 0,
    showNavButtons: false,
    disabled: false,
    showIcon: false,
    longLabels: false,
    customSpacing: false,
    manyTabs: false,
    ...badgeArgs,
    'badge.size': 'base',
    'badge.text': '1',
    'badge.severity': 'primary',
  },
  argTypes: {
    activeIndex: {
      control: { type: 'number', min: 0, max: orderTabs.length - 1, step: 1 },
    },
    layout: { control: 'radio', options: ['content', 'equal'] },
    scrollable: { control: 'boolean' },
    minTabWidth: {
      description: 'Минимальная ширина равных вкладок при включённой прокрутке',
      control: { type: 'number', min: 0 },
      if: { arg: 'layout', eq: 'equal' },
    },
    showNavButtons: { control: 'boolean', if: { arg: 'scrollable' } },
    disabled: { control: 'boolean' },
    showIcon: { control: 'boolean' },
    longLabels: { control: 'boolean' },
    customSpacing: { control: 'boolean' },
    manyTabs: { control: 'boolean' },
    ...badgeArgTypes,
  },
  parameters: {
    layout: 'fullscreen',
    controls: {
      include: [
        'theme',
        'activeIndex',
        'layout',
        'scrollable',
        'showNavButtons',
        'minTabWidth',
        'disabled',
        'manyTabs',
        'longLabels',
        'customSpacing',
        'showIcon',
        ...Object.keys(badgeArgs),
      ],
    },
  },
}
export default meta

type Story = StoryObj<StoryArgs>

export const Overview: Story = {
  parameters: overviewParameters,
  render: ({ onChange }) => <TabsOverview onChange={onChange} />,
}

const TabsStory: Story = {
  render: (args) => {
    const [, updateArgs] = useArgs<StoryArgs>()
    const { activeIndex, manyTabs, longLabels, showIcon, onChange } = args
    const tabs = manyTabs ? orderTabs : orderTabs.slice(0, 2)
    const badge = createBadge(args)
    const badgeLabel = args['badge.dot']
      ? 'есть обновления'
      : args['badge.text']

    useEffect(() => {
      if (activeIndex >= tabs.length) updateArgs({ activeIndex: 0 })
    }, [activeIndex, tabs.length, updateArgs])

    return (
      <TabsExample
        activeIndex={activeIndex}
        disabled={args.disabled}
        items={tabs.map(({ longLabel, Icon, ...item }, index) => {
          const label = longLabels ? longLabel : item.label
          const showBadge = index === 0 && args.showBadge

          return {
            ...item,
            label,
            Icon: showIcon ? Icon : undefined,
            badge: showBadge ? badge : undefined,
            accessibilityLabel: showBadge
              ? `${label}, ${badgeLabel}`
              : undefined,
          }
        })}
        layout={args.layout}
        minTabWidth={args.minTabWidth}
        scrollable={args.scrollable}
        showNavButtons={args.showNavButtons}
        withCustomSpacing={args.customSpacing}
        onChange={(index) => {
          updateArgs({ activeIndex: index })
          onChange?.(index)
        }}
      />
    )
  },
}

export { TabsStory as Tabs }
