import type { Meta, StoryObj } from '@storybook/react'
import { IconUser } from '@tabler/icons-react-native'
import { StyleSheet } from 'react-native-unistyles'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import { Caption } from '../../Typography'

import {
  ToggleButtonGroup,
  type ToggleButtonGroupItem,
  type ToggleButtonGroupProps,
} from '../ToggleButtonGroup'

import { ToggleButtonGroupOverview } from './ToggleButtonGroupOverview'

const appearanceLabels = {
  text: 'Только текст',
  icon: 'Иконки',
  image: 'Изображения',
  mixed: 'Смешанный ряд',
}

type StoryArgs = ToggleButtonGroupProps<string> & {
  disabled: boolean
  Оформление: keyof typeof appearanceLabels
}

const exampleImage = require('../../ToggleButton/hotels.png')

const mixedContent = ['text', 'icon', 'image'] as const
const valueHint = 'Кнопка, выбранная через value, может быть за экраном.'

const items: ReadonlyArray<ToggleButtonGroupItem<string>> = [
  { id: 'all', label: 'Все услуги' },
  { id: 'personal', label: 'Персональные', Icon: IconUser },
  { id: 'hotels', label: 'Отели', imageSource: exampleImage },
  { id: 'express', label: 'Экспресс-доставка', disabled: true },
  { id: 'international', label: 'Международные отправления' },
  { id: 'pickup', label: 'Пункты выдачи' },
]

const meta: Meta<StoryArgs> = {
  title: 'Form/ToggleButtonGroup',
  component: ToggleButtonGroup,
  tags: ['version:2.0', 'design:pending'],
  args: {
    onValueChange: action('onValueChange'),
    onScrollOffsetChange: action('onScrollOffsetChange'),
    accessibilityLabel: 'Категории услуг',
    disabled: false,
    items,
    Оформление: 'mixed',
    testID: 'ToggleButtonGroupPreview',
    value: 'all',
  },
  argTypes: {
    value: {
      description: valueHint,
      control: {
        type: 'select',
        labels: {
          null: 'Без выбора',
          ...Object.fromEntries(items.map(({ id, label }) => [id, label])),
        },
      },
      options: [null, ...items.map(({ id }) => id)],
    },
    Оформление: {
      control: { type: 'select', labels: appearanceLabels },
      options: Object.keys(appearanceLabels),
    },
    disabled: { control: 'boolean' },
  },
  parameters: {
    layout: 'fullscreen',
    controls: { include: ['Оформление', 'value', 'disabled'] },
  },
  render: ({
    disabled,
    items,
    onValueChange,
    Оформление: appearance,
    ...props
  }) => {
    const [, updateArgs] = useArgs<StoryArgs>()

    return (
      <>
        <ToggleButtonGroup
          {...props}
          items={items.map((item, index) => {
            const content =
              appearance === 'mixed'
                ? mixedContent[index % mixedContent.length]
                : appearance

            return {
              ...item,
              Icon: content === 'icon' ? (item.Icon ?? IconUser) : undefined,
              imageSource:
                content === 'image'
                  ? (item.imageSource ?? exampleImage)
                  : undefined,
              disabled: disabled || item.disabled,
            }
          })}
          onValueChange={(value) => {
            onValueChange?.(value)
            updateArgs({ value })
          }}
        />
        <Caption color='secondary' style={styles.valueHint}>
          {valueHint}
        </Caption>
      </>
    )
  },
}

export default meta

export const Overview: StoryObj<typeof meta> = {
  parameters: { controls: { include: ['theme'] } },
  render: () => <ToggleButtonGroupOverview items={items} />,
}

export const Interactive: StoryObj<typeof meta> = {}

const styles = StyleSheet.create(({ semantic }) => ({
  valueHint: {
    marginHorizontal: semantic.dimension.space[400],
    marginTop: semantic.dimension.space[200],
  },
}))
