import type { Meta, StoryObj } from '@storybook/react'

import { useCallback, useEffect, useState } from 'react'
import { action } from 'storybook/actions'
import { useArgs } from 'storybook/preview-api'

import { overviewParameters } from '@/storybook/overviewPreset'

import { InputOtp } from '../InputOtp'

import { InputOtpOverview } from './InputOtpOverview'

const meta: Meta<typeof InputOtp> = {
  title: 'Form Input/InputOtp',
  tags: ['version:2.0', 'design:pending'],
  component: InputOtp,
  args: {
    onChange: action('onChange'),
    disabled: false,
    error: false,
    length: 4,
    value: '',
  },
  argTypes: { length: { control: 'radio', options: [4, 6] } },
  parameters: {
    controls: { include: ['theme', 'length', 'value', 'error', 'disabled'] },
  },
  render: ({ onChange: onChangeAction, ...args }) => {
    const [, updateArgs] = useArgs()
    const [value, setValue] = useState(args.value)

    const onChange = useCallback(
      (nextValue: string) => {
        setValue(nextValue)
        updateArgs({ value: nextValue })
        onChangeAction?.(nextValue)
      },
      [onChangeAction, updateArgs]
    )

    useEffect(() => {
      setValue(args.value)
    }, [args.value])

    return (
      <InputOtp
        accessibilityLabel='Код подтверждения'
        {...args}
        value={value}
        onChange={onChange}
      />
    )
  },
}

export default meta

type Story = StoryObj<typeof InputOtp>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => <InputOtpOverview />,
}

const InputOtpStory: Story = {}

export { InputOtpStory as InputOtp }
