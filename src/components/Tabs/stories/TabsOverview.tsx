import {
  IconPackageExport,
  IconPackageImport,
} from '@tabler/icons-react-native'
import { useState, type ReactNode } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { useUnistyles } from 'react-native-unistyles'

import { StoryLink } from '@/storybook/StoryLink'
import { overviewStyles } from '@/storybook/overviewPreset'

import type { TabsProps } from '..'

import { Badge } from '../../Badge'
import { ToggleSwitch } from '../../ToggleSwitch'
import { Body, Title } from '../../Typography'

import { orderTabs, TabsExample, type ExampleTab } from './TabsExample'

const parcelTabs: ExampleTab[] = [
  {
    key: 'sending',
    label: 'Отправляю',
    Icon: IconPackageExport,
    badge: <Badge>1</Badge>,
    accessibilityLabel: 'Отправляю, одна посылка',
    content: 'Курьер заберёт посылку сегодня с 14:00 до 16:00.',
  },
  {
    key: 'receiving',
    label: 'Получаю',
    Icon: IconPackageImport,
    content: 'Посылка ждёт вас в пункте на Лесной улице.',
  },
]

const detailsTabs: ExampleTab[] = [
  { key: 'order', label: 'Заказ', content: 'Доставка до двери, 2 места.' },
  { key: 'payment', label: 'Оплата', content: 'Заказ оплачен картой.' },
  {
    key: 'history',
    label: 'История перемещений',
    content: 'Сегодня в 10:30 заказ передали курьеру.',
  },
]

const sections = orderTabs.map(({ key, label, content }) => ({
  key,
  label,
  content,
}))

const shippingTabs: ExampleTab[] = [
  { key: 'sender', label: 'Отправитель', content: 'Анна Смирнова, Казань' },
  { key: 'recipient', label: 'Получатель', content: 'Илья Петров, Самара' },
  { key: 'parcel', label: 'Посылка', content: 'Коробка, 3 кг' },
  { key: 'delivery', label: 'Доставка', content: 'До пункта выдачи, 2 дня' },
  { key: 'services', label: 'Услуги', content: 'Дополнительная упаковка' },
]

type SectionProps = Pick<
  TabsProps,
  | 'layout'
  | 'scrollable'
  | 'showNavButtons'
  | 'navButtonBackgroundColor'
  | 'disabled'
  | 'onChange'
> & {
  readonly title: string
  readonly items: ExampleTab[]
  readonly description: ReactNode
  readonly note?: string
}

const TabsSection = ({
  title,
  description,
  note,
  onChange,
  ...props
}: SectionProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <View style={overviewStyles.section}>
      <View style={[overviewStyles.column, overviewStyles.sectionHeader]}>
        <Title accessibilityRole='header' level='h4'>
          {title}
        </Title>
        <Body paragraph size='base'>
          {description}
        </Body>
      </View>
      <TabsExample
        {...props}
        activeIndex={activeIndex}
        onChange={(index) => {
          setActiveIndex(index)
          onChange?.(index)
        }}
      />
      {note ? (
        <View style={overviewStyles.column}>
          <Body paragraph size='base' style={overviewStyles.note}>
            {note}
          </Body>
        </View>
      ) : null}
    </View>
  )
}

export const TabsOverview = ({ onChange }: Pick<TabsProps, 'onChange'>) => {
  const { theme, rt } = useUnistyles()
  const { surface } = theme.semantic.colorScheme.color.bg
  const [disabled, setDisabled] = useState(false)
  const [recipientDisabled, setRecipientDisabled] = useState(false)

  return (
    <ScrollView
      contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
    >
      <View style={overviewStyles.column}>
        <Body paragraph>Вкладки объединяют равноправные разделы экрана.</Body>
      </View>

      <TabsSection
        scrollable
        description={
          <Text>
            Раздел открывается по нажатию на любую часть вкладки, включая иконку
            и <StoryLink to='Badge' />. Повторное нажатие не меняет выбор.
          </Text>
        }
        items={parcelTabs}
        note='При возврате панель создаётся заново. Чтобы восстановить позицию прокрутки, приложению нужно сохранить её отдельно.'
        title='Выбор вкладки'
        onChange={onChange}
      />

      <TabsSection
        description='Вкладки делят доступное место поровну. Без прокрутки длинные названия сокращаются многоточием.'
        items={detailsTabs}
        layout='equal'
        title='Одинаковая ширина'
        onChange={onChange}
      />

      <TabsSection
        scrollable
        description='По умолчанию ширина вкладки зависит от содержимого. Если места мало, включите прокрутку. Смахивание сдвигает ленту без смены раздела.'
        items={sections}
        note='Если выбранная вкладка видна лишь частично, лента автоматически сдвигается к ней.'
        title='Прокрутка ленты'
        onChange={onChange}
      />

      <View style={overviewStyles.section}>
        <TabsSection
          scrollable
          showNavButtons
          description='Стрелки появляются, когда вкладки не помещаются. Нажатие сдвигает ленту на 80% видимой ширины. У края ленты одна из стрелок отключается.'
          disabled={disabled}
          items={shippingTabs.map((item) =>
            item.key === 'recipient'
              ? { ...item, disabled: recipientDisabled }
              : item
          )}
          layout='equal'
          navButtonBackgroundColor={
            rt.themeName === 'dark'
              ? surface.canvas.default
              : surface.default.default
          }
          note='Здесь все вкладки подстраиваются под самую широкую. Цвет градиента под стрелками можно подобрать под фон ленты.'
          title='Прокрутка со стрелками'
          onChange={onChange}
        />
        <View style={overviewStyles.column}>
          <ToggleSwitch
            checked={recipientDisabled}
            disabled={disabled}
            label='Заблокировать «Получатель»'
            onCheckedChange={setRecipientDisabled}
          />
          <ToggleSwitch
            caption='Свайпы и стрелки остаются доступны'
            checked={disabled}
            label='Заблокировать все вкладки'
            onCheckedChange={setDisabled}
          />
        </View>
      </View>
    </ScrollView>
  )
}
