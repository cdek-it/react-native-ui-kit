import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import {
  ToggleButtonGroup,
  type ToggleButtonGroupItem,
  type ToggleButtonGroupProps,
} from '..'
import { Body, Title } from '../../Typography'

const deliveryOptions: ReadonlyArray<ToggleButtonGroupItem<string>> = [
  { id: 'courier', label: 'Курьером' },
  { id: 'pickup', label: 'В пункт выдачи' },
  { id: 'express', label: 'Экспресс', disabled: true },
]

const usageRules = [
  {
    title: 'Один параметр на группу',
    description:
      'Объединяйте взаимоисключающие варианты. Например, «За неделю», «За месяц» и «За год» задают один период отчёта.',
  },
  {
    title: 'Короткие подписи в одном стиле',
    description:
      'Называйте сам вариант. Пишите «Активные» или «Завершённые», с прописной буквы и без точки. Длинная подпись увеличивает ширину кнопки и оставляет меньше места для соседних вариантов.',
  },
  {
    title: 'Одна подпись во всех состояниях',
    description:
      'Сохраняйте текст при выборе и при блокировке. Так вариант остаётся узнаваемым, а ширина кнопки при переключении сохраняется.',
  },
  {
    title: 'Иконка или изображение дополняют подпись',
    description:
      'Используйте их, когда они помогают быстрее узнать вариант. Подпись остаётся видимой и понятной сама по себе.',
  },
  {
    title: 'Выбор и фокус различимы',
    description:
      'У выбранного, недоступного и сфокусированного вариантов свои состояния. На платформах с курсором подсветка при наведении одинакова для выбранной и обычной кнопки. В режиме принудительных цветов обозначайте выбор также рамкой или значком.',
  },
  {
    title: 'Штатное оформление',
    description:
      'Используйте размер, отступы, шрифт, цвета и границы из дизайн-системы. В макете сохраняйте связь с мастер-компонентом. Если нужен новый вариант оформления, согласуйте его с командой дизайн-системы.',
  },
  {
    title: 'Ошибка рядом с группой',
    description:
      'Если выбор обязателен, покажите пояснение рядом с группой. Например, «Выберите категорию услуги».',
  },
]

export const ToggleButtonGroupOverview = ({
  items,
}: Pick<ToggleButtonGroupProps<string>, 'items'>) => {
  const [delivery, setDelivery] = useState('courier')
  const [service, setService] = useState('pickup')

  return (
    <ScrollView contentContainerStyle={styles.overview}>
      <View style={styles.textColumn}>
        <Body paragraph>
          ToggleButtonGroup подходит, когда нужно выбрать один вариант и быстро
          менять его на том же экране. Например, отфильтровать заказы по
          статусу, сменить категорию услуг или выбрать период отчёта.
        </Body>
      </View>

      <View style={styles.section}>
        <ToggleButtonGroup
          accessibilityLabel='Способ доставки'
          items={deliveryOptions}
          value={delivery}
          onValueChange={setDelivery}
        />
        <View style={styles.example}>
          <View style={[styles.textColumn, styles.textBlock]}>
            <Title accessibilityRole='header' level='h4'>
              Длинный ряд
            </Title>
            <Body paragraph size='base'>
              «Все услуги» с текстом, «Персональные» с иконкой, «Отели» с
              изображением.
            </Body>
          </View>
          <ToggleButtonGroup
            accessibilityLabel='Категории услуг'
            items={items}
            testID='ToggleButtonGroupOverviewScroll'
            value={service}
            onValueChange={setService}
          />
        </View>
      </View>

      <View style={[styles.textColumn, styles.section]}>
        <Title accessibilityRole='header' level='h2'>
          Как использовать
        </Title>
        {usageRules.map(({ title, description }) => (
          <View key={title} style={styles.textBlock}>
            <Title accessibilityRole='header' level='h4'>
              {title}
            </Title>
            <Body paragraph size='base'>
              {description}
            </Body>
          </View>
        ))}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  overview: {
    gap: semantic.dimension.space[800],
    paddingTop: semantic.dimension.space[400],
    paddingBottom: semantic.dimension.space[800],
  },
  textColumn: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: semantic.dimension.space[400],
  },
  section: { gap: semantic.dimension.space[500] },
  example: { gap: semantic.dimension.space[200] },
  textBlock: { gap: semantic.dimension.space[100] },
}))
