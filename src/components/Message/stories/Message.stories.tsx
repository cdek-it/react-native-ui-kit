import type { Meta, StoryObj } from '@storybook/react'
import { IconUserCircle } from '@tabler/icons-react-native'
import { useState } from 'react'
import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { action } from 'storybook/actions'

import { overviewParameters } from '@/storybook/overviewPreset'

import { Button, ButtonSeverity } from '../../Button'
import { Body } from '../../Typography'

import { Message, type MessageProps } from '../Message'

import { MessageOverview } from './MessageOverview'

type MediaProps = Pick<MessageProps, 'hiddenIcon' | 'Icon' | 'imageSource'>

const appIcon: number = require('../../../../icon.png')

const mediaOptions = {
  none: { hiddenIcon: true },
  default: {},
  custom: { Icon: IconUserCircle },
  image: { imageSource: appIcon },
} satisfies Record<string, MediaProps>

type ExampleProps = Omit<MessageProps, 'body' | 'footer' | keyof MediaProps> & {
  readonly media: keyof typeof mediaOptions
  readonly body: string
  readonly withFooter: boolean
}

const Footer = ({ severity = 'info' }: Pick<MessageProps, 'severity'>) => {
  const confirm = { label: 'Понятно', onPress: action('footer.confirm') }
  const cancel = { label: 'Отменить', onPress: action('footer.cancel') }

  return severity === 'secondary' ? (
    <>
      <Button {...confirm} size='small' variant='secondary' />
      <Button {...cancel} size='small' variant='tertiary' />
    </>
  ) : (
    <>
      <ButtonSeverity {...confirm} severity={severity} size='small' />
      <ButtonSeverity
        {...cancel}
        appearance='text'
        severity={severity}
        size='small'
      />
    </>
  )
}

const Example = ({ media, body, withFooter, ...args }: ExampleProps) => {
  const [attempt, setAttempt] = useState(0)
  const [visible, setVisible] = useState(true)
  const close = () => {
    args.onClose?.()
    setVisible(false)
  }

  if (!visible) {
    return <Button label='Показать снова' onPress={() => setVisible(true)} />
  }

  return (
    <ScrollView contentContainerStyle={styles.examples}>
      <Message
        {...args}
        {...mediaOptions[media]}
        body={body ? <Body size='base'>{body}</Body> : undefined}
        footer={withFooter ? <Footer severity={args.severity} /> : undefined}
        key={attempt}
        onClose={args.onClose ? close : undefined}
      />
      {args.timerValue !== undefined && args.timerValue > 0 ? (
        <Button
          label='Перезапустить таймер'
          onPress={() => setAttempt((value) => value + 1)}
        />
      ) : null}
    </ScrollView>
  )
}

type StoryArgs = ExampleProps & { readonly closable: boolean }

const meta = {
  title: 'Message/Message',
  component: Message,
  tags: ['version:2.0', 'design:pending'],
  render: ({ closable, onClose, ...args }) => (
    <Example {...args} onClose={closable ? onClose : undefined} />
  ),
  args: {
    severity: 'info',
    media: 'default',
    title: 'Сообщение',
    caption: 'Подпись',
    closable: true,
    body: 'Обновление до v2.4 готово к публикации',
    withFooter: true,
    timerValue: 10,
    onClose: action('onClose'),
    onTimerFinish: action('onTimerFinish'),
  },
  argTypes: {
    severity: {
      control: 'radio',
      options: ['secondary', 'info', 'success', 'warning', 'danger'],
    },
    media: { control: 'radio', options: Object.keys(mediaOptions) },
    title: { control: 'text' },
    caption: { control: 'text' },
    closable: { control: 'boolean' },
    body: { control: 'text' },
    withFooter: { control: 'boolean' },
    timerValue: { control: { type: 'number', min: 0 } },
  },
  parameters: {
    controls: {
      include: [
        'theme',
        'severity',
        'media',
        'title',
        'caption',
        'closable',
        'body',
        'withFooter',
        'timerValue',
      ],
    },
  },
} satisfies Meta<StoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => <MessageOverview imageSource={appIcon} />,
}

const MessageStory: Story = { name: 'Message' }

export { MessageStory as Message }

const styles = StyleSheet.create(({ semantic }) => ({
  examples: {
    gap: semantic.dimension.space[400],
    paddingVertical: semantic.dimension.space[400],
  },
}))
