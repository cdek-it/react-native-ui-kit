import type { Meta, StoryObj } from '@storybook/react'
import { IconWifiOff } from '@tabler/icons-react-native'
import { useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { StyleSheet } from 'react-native-unistyles'
import { action } from 'storybook/actions'

import { overviewParameters, overviewStyles } from '@/storybook/overviewPreset'

import { Button, ButtonSeverity } from '../../Button'
import { Body, Title } from '../../Typography'
import { Toast } from '../Toast'
import { ToastProvider, useToast } from '../ToastProvider'
import type { ToastOptions, ToastProviderProps, ToastId } from '../types'

type StoryArgs = Pick<
  ToastOptions,
  | 'title'
  | 'caption'
  | 'position'
  | 'severity'
  | 'priority'
  | 'duration'
  | 'closable'
> & {
  readonly media: 'status' | 'timer' | 'offline'
  readonly withBody: boolean
  readonly withFooter: boolean
  readonly maxVisible: ToastProviderProps['maxVisible']
}

const Playground = ({
  media,
  withBody,
  withFooter,
  maxVisible,
  ...props
}: StoryArgs) => {
  const toast = useToast()
  const count = useRef(0)
  const last = useRef<ToastId | null>(null)
  const show = () => {
    count.current += 1
    const undo = () => {
      if (id && toast.dismiss(id)) action('undo')(id)
    }
    const id = toast.show({
      ...props,
      title: `${props.title} №${count.current}`,
      ...(media === 'timer'
        ? { showTimer: true as const }
        : { Icon: media === 'offline' ? IconWifiOff : undefined }),
      body: withBody ? <Body>Накладная 123456</Body> : undefined,
      footer: withFooter ? (
        <ButtonSeverity
          label='Отменить'
          severity='warning'
          size='small'
          onPress={undo}
        />
      ) : undefined,
      onDismiss: action('onDismiss'),
    })

    if (id) last.current = id
    else action('overflow')('Нет места для обычного сообщения')
  }

  return (
    <ScrollView contentContainerStyle={styles.center}>
      <Body>
        Нажмите несколько раз. Смахните переднюю карточку, чтобы вернуться к
        предыдущей.
      </Body>
      <Button label='Показать Toast' onPress={show} />
      <Button
        label='Закрыть последний'
        onPress={() => {
          if (last.current) toast.dismiss(last.current)
        }}
      />
    </ScrollView>
  )
}

const meta = {
  title: 'Toast/Toast',
  component: Toast,
  tags: [],
  args: {
    title: 'Заказ скрыт',
    caption: 'Можно вернуть в список',
    severity: 'warning',
    position: 'top',
    duration: 5000,
    media: 'timer',
    priority: 'normal',
    closable: true,
    withBody: false,
    withFooter: true,
    maxVisible: 4,
  },
  render: (args) => (
    <GestureHandlerRootView style={styles.root}>
      <ToastProvider maxVisible={args.maxVisible}>
        <Playground {...args} />
      </ToastProvider>
    </GestureHandlerRootView>
  ),
  argTypes: {
    severity: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
    },
    position: { control: 'radio', options: ['top', 'bottom'] },
    media: { control: 'select', options: ['status', 'timer', 'offline'] },
    priority: { control: 'radio', options: ['normal', 'high'] },
    duration: { control: { type: 'range', min: 1000, max: 15000, step: 500 } },
    maxVisible: { control: 'select', options: [1, 2, 3, 4] },
    title: { control: 'text' },
    caption: { control: 'text' },
    closable: { control: 'boolean' },
    withBody: { control: 'boolean' },
    withFooter: { control: 'boolean' },
  },
  parameters: {
    layout: 'fullscreen',
    controls: {
      include: [
        'theme',
        'title',
        'caption',
        'severity',
        'position',
        'duration',
        'media',
        'priority',
        'closable',
        'withBody',
        'withFooter',
        'maxVisible',
      ],
    },
  },
} satisfies Meta<StoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Overview: Story = {
  parameters: overviewParameters,
  render: () => (
    <GestureHandlerRootView style={styles.root}>
      <ToastProvider>
        <OverviewExamples />
      </ToastProvider>
    </GestureHandlerRootView>
  ),
}
const OverviewExamples = () => {
  const toast = useToast()
  const number = useRef(0)
  const notify = () => {
    number.current += 1
    toast.show({
      title: `Отправление №${number.current}`,
      caption: 'Прибыло в пункт выдачи',
      severity: 'success',
      showTimer: true,
    })
  }

  return (
    <ScrollView contentContainerStyle={overviewStyles.content}>
      <View style={[overviewStyles.column, overviewStyles.sections]}>
        <Body>
          Toast ненадолго показывает результат действия поверх экрана.
        </Body>
        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Стопка уведомлений
          </Title>
          <Body style={overviewStyles.note}>
            Нажмите несколько раз. Время идёт только у передней карточки.
            Закройте её крестиком или смахните в сторону, чтобы продолжить
            предыдущий отсчёт.
          </Body>
          <Button label='Показать сверху' onPress={notify} />
          <Button
            label='Показать снизу'
            onPress={() =>
              toast.show({
                title: 'Скопировано',
                position: 'bottom',
                duration: 2000,
                closable: false,
              })
            }
          />
        </View>
        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Состояния карточки
          </Title>
          <Toast title='Курьер позвонит перед приездом' />
          <Toast severity='success' title='Адрес сохранён' />
          <Toast
            caption='Продлите хранение в карточке заказа'
            severity='warning'
            title='Завтра истечёт срок хранения'
          />
          <Toast
            Icon={IconWifiOff}
            severity='danger'
            title='Нет подключения к сети'
          />
        </View>
        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Действие с ограниченным временем
          </Title>
          <Body style={overviewStyles.note}>
            Вернуть заказ можно, пока карточка видна. После закрытия она
            остаётся доступна для повторного показа в этом примере.
          </Body>
          <Button
            label='Скрыть заказ'
            onPress={() => {
              const id = toast.show({
                title: 'Заказ скрыт',
                severity: 'warning',
                showTimer: true,
                position: 'bottom',
                priority: 'high',
                dedupeKey: 'undo',
                footer: (
                  <ButtonSeverity
                    label='Отменить'
                    severity='warning'
                    onPress={() => {
                      if (id && toast.dismiss(id))
                        toast.show({
                          title: 'Заказ возвращён',
                          severity: 'success',
                          position: 'bottom',
                        })
                    }}
                  />
                ),
              })
            }}
          />
        </View>
      </View>
    </ScrollView>
  )
}

const ToastStory: Story = { name: 'Toast' }
export { ToastStory as Toast }
const styles = StyleSheet.create(
  ({
    semantic: {
      dimension: { space },
    },
  }) => ({
    root: { flex: 1 },
    center: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: space[400],
      gap: space[400],
    },
  })
)
