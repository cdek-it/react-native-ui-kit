import Slider from '@react-native-community/slider'
import type { Meta, StoryObj } from '@storybook/react'
import { IconList, IconMapPin } from '@tabler/icons-react-native'
import { View } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import {
  overviewParameters,
  overviewStyles,
} from '../../../../.storybook/overviewPreset'

import { SelectButton, type SelectButtonProps } from '../SelectButton'

import { SelectButtonOverview } from './SelectButtonOverview'

const buttons = [
  { label: 'Список', Icon: IconList, key: 'list' },
  { label: 'Карта', Icon: IconMapPin, key: 'map' },
]

type CommonProps = Pick<
  SelectButtonProps,
  'buttons' | 'disabled' | 'onPress' | 'size' | 'style' | 'testID'
>

const AnimatedExample = ({ buttons, ...props }: CommonProps) => {
  const position = useSharedValue(0)

  return (
    <View style={overviewStyles.examples}>
      <SelectButton {...props} buttons={buttons} position={position} />
      <Slider
        accessibilityLabel='Позиция выбранного сегмента'
        disabled={props.disabled}
        maximumValue={buttons.length - 1}
        minimumValue={0}
        step={0.1}
        value={0}
        onValueChange={(value) => {
          position.value = value
        }}
      />
    </View>
  )
}

const meta: Meta<typeof SelectButton> = {
  title: 'Form/SelectButton',
  tags: ['version:2.0', 'design:pending'],
  component: SelectButton,
  args: { onPress: action('onPress'), buttons, size: 'base', disabled: false },
  argTypes: {
    size: { control: 'radio', options: ['small', 'base', 'large', 'xlarge'] },
    disabled: { control: 'boolean' },
  },
  parameters: { controls: { include: ['theme', 'size', 'disabled'] } },
}

export default meta

type Story = StoryObj<typeof SelectButton>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => <SelectButtonOverview />,
}

export const Uncontrolled: Story = { args: { initialIndex: 1 } }

export const Controlled: Story = {
  args: { selectedIndex: 1 },
  argTypes: {
    selectedIndex: {
      control: { type: 'range', min: 0, max: buttons.length - 1, step: 1 },
    },
  },
  parameters: {
    controls: { include: ['theme', 'size', 'disabled', 'selectedIndex'] },
  },
  render: ({
    buttons,
    disabled,
    onPress,
    selectedIndex = 1,
    size,
    style,
    testID,
  }) => {
    const [, updateArgs] = useArgs()

    return (
      <SelectButton
        buttons={buttons}
        disabled={disabled}
        selectedIndex={selectedIndex}
        size={size}
        style={style}
        testID={testID}
        onPress={(index) => {
          updateArgs({ selectedIndex: index })
          onPress?.(index)
        }}
      />
    )
  },
}

export const Animated: Story = {
  args: {
    buttons: [
      { key: 'day', label: 'День' },
      { key: 'week', label: 'Неделя' },
      { key: 'month', label: 'Месяц' },
    ],
  },
  render: (args) => <AnimatedExample {...args} />,
}
