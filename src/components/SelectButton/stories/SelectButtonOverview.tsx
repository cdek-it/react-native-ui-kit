import {
  IconLayoutGrid,
  IconList,
  IconMapPin,
} from '@tabler/icons-react-native'
import { useState } from 'react'
import { ScrollView, View } from 'react-native'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { ToggleSwitch } from '../../ToggleSwitch'
import { Body, Caption, Title } from '../../Typography'

import { SelectButton } from '../SelectButton'

const deliveryDate = [
  { key: 'today', label: 'Сегодня' },
  { key: 'tomorrow', label: 'Завтра' },
  { key: 'later', label: 'Позже' },
]
const places = [
  { key: 'list', label: 'Список', Icon: IconList },
  { key: 'map', label: 'Карта', Icon: IconMapPin },
]
const layout = [
  { key: 'list', accessibilityLabel: 'Список', Icon: IconList },
  { key: 'grid', accessibilityLabel: 'Сетка', Icon: IconLayoutGrid },
]
const payment = [
  { key: 'now', label: 'Сейчас' },
  { key: 'later', label: 'При получении заказа' },
]
const periods = [
  { key: 'day', label: 'День' },
  { key: 'week', label: 'Неделя' },
]
const sizes = ['small', 'base', 'large', 'xlarge'] as const

export const SelectButtonOverview = () => {
  const [disabled, setDisabled] = useState(false)

  return (
    <ScrollView
      contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
    >
      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Body paragraph>
          SelectButton позволяет выбрать один вариант в строке. Для независимых
          фильтров подойдёт <StoryLink to='ToggleButton' />.
        </Body>
        <SelectButton buttons={deliveryDate} />
        <Body paragraph size='base' style={overviewStyles.note}>
          По умолчанию выбран первый сегмент. Нажать можно в любой точке
          сегмента. Повторное нажатие не снимает выбор.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Варианты с иконками
        </Title>
        <View style={overviewStyles.examples}>
          <SelectButton buttons={places} />
          <SelectButton buttons={layout} initialIndex={1} />
        </View>
        <Body paragraph size='base' style={overviewStyles.note}>
          Если видна только иконка, у каждого сегмента должно быть своё название
          для скринридера.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Длинная подпись
        </Title>
        <SelectButton buttons={payment} initialIndex={1} />
        <Body paragraph size='base' style={overviewStyles.note}>
          Сегменты одинаковой ширины. Если подпись переносится, высота всей
          группы увеличивается.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Блокировка группы
        </Title>
        <SelectButton
          buttons={deliveryDate}
          disabled={disabled}
          initialIndex={1}
        />
        <ToggleSwitch
          checked={disabled}
          label='Заблокировать выбор'
          onCheckedChange={setDisabled}
        />
        <Body paragraph size='base' style={overviewStyles.note}>
          Блокируется вся группа. Выделение исчезает до разблокировки, выбранное
          значение сохраняется.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Размеры
        </Title>
        <Body paragraph>
          По умолчанию используется base. Для мобильных экранов в макете
          предусмотрен xlarge.
        </Body>
        <View style={overviewStyles.examples}>
          {sizes.map((size) => (
            <View key={size} style={overviewStyles.sectionHeader}>
              <Caption style={overviewStyles.note}>{size}</Caption>
              <SelectButton buttons={periods} size={size} />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}
