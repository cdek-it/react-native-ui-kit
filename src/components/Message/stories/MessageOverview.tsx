import { IconPackage } from '@tabler/icons-react-native'
import { useState, type ReactNode } from 'react'
import { type ImageSourcePropType, ScrollView, View } from 'react-native'

import { StoryLink } from '@/storybook/StoryLink'
import { overviewStyles } from '@/storybook/overviewPreset'

import { Button, ButtonSeverity } from '../../Button'
import { Body, Title } from '../../Typography'

import { Message } from '../Message'

const statuses = [
  { severity: 'secondary', title: 'Самовывоз по паспорту' },
  { severity: 'info', title: 'Курьер позвонит за час до приезда' },
  { severity: 'success', title: 'Заказ передан курьеру' },
  { severity: 'warning', title: 'Завтра истекает срок хранения' },
  {
    severity: 'danger',
    title: 'Не удалось сохранить адрес',
    caption: 'Проверьте подключение и повторите попытку',
  },
] as const

const Section = ({
  title,
  children,
}: {
  readonly title: string
  readonly children: ReactNode
}) => (
  <View style={overviewStyles.section}>
    <Title accessibilityRole='header' level='h4'>
      {title}
    </Title>
    {children}
  </View>
)

const MessageParts = () => {
  const [state, setState] = useState<'idle' | 'running' | 'closed'>('idle')
  const running = state === 'running'
  const close = () => setState('closed')

  if (state === 'closed') {
    return (
      <Button
        label='Показать сообщение'
        size='small'
        variant='tertiary'
        onPress={() => setState('idle')}
      />
    )
  }

  return (
    <Message
      body={<Body size='base'>Дополнительное содержимое</Body>}
      caption='Подпись под заголовком'
      footer={
        <>
          <ButtonSeverity
            label={
              running
                ? 'Остановить обратный отсчёт'
                : 'Запустить обратный отсчёт'
            }
            severity='info'
            size='small'
            onPress={() => setState(running ? 'idle' : 'running')}
          />
          <ButtonSeverity
            appearance='text'
            label='Скрыть сообщение'
            severity='info'
            size='small'
            onPress={close}
          />
        </>
      }
      timerValue={running ? 5 : 0}
      title='Заголовок сообщения'
      onClose={close}
      onTimerFinish={() => setState('idle')}
    />
  )
}

export const MessageOverview = ({
  imageSource,
}: {
  readonly imageSource: ImageSourcePropType
}) => (
  <ScrollView contentContainerStyle={overviewStyles.content}>
    <View style={[overviewStyles.column, overviewStyles.sections]}>
      <View style={overviewStyles.section}>
        <Body paragraph>
          Message — встроенное сообщение с заголовком и необязательной подписью.
        </Body>
        <Body paragraph size='base' style={overviewStyles.note}>
          Ширину задаёт родитель или style. Текст переносится, высота зависит от
          содержимого.
        </Body>
      </View>

      <Section title='Статусы'>
        <Body paragraph size='base' style={overviewStyles.note}>
          Статус задаёт цвет и штатную иконку. По умолчанию выбран info.
        </Body>
        <View style={overviewStyles.examples}>
          {statuses.map((props) => (
            <View key={props.severity} style={overviewStyles.sectionHeader}>
              <Body size='base' weight='bold'>
                {props.severity}
              </Body>
              <Message {...props} />
            </View>
          ))}
        </View>
      </Section>

      <Section title='Иконка и изображение'>
        <Message Icon={IconPackage} title='Своя SVG-иконка' />
        <Message imageSource={imageSource} title='Изображение вместо иконки' />
        <Message hiddenIcon title='Без иконки' />
        <Body paragraph size='base' style={overviewStyles.note}>
          Изображение заменяет любую иконку. Если скрыть его через hiddenIcon,
          место слева освобождается для текста и действий.
        </Body>
      </Section>

      <Section title='Состав сообщения'>
        <MessageParts />
        <Body paragraph size='base' style={overviewStyles.note}>
          В body можно передать своё содержимое, а в footer — действия. Обе
          области независимы. Кнопки переносятся на следующую строку, если места
          мало.
        </Body>
        <StoryLink isStandalone to='ButtonSeverity' />
      </Section>

      <Section title='Закрытие и таймер'>
        <Body paragraph size='base'>
          Крестик появляется при переданном onClose. По нажатию Message вызывает
          обработчик, а видимостью управляет экран.
        </Body>
        <Body paragraph size='base'>
          Полоса внизу показывает оставшееся время. Длительность задаётся в
          секундах через timerValue. По окончании отсчёта Message вызывает
          onTimerFinish и остаётся видимым.
        </Body>
      </Section>
    </View>
  </ScrollView>
)
