import { IconChevronRight, IconFileText } from '@tabler/icons-react-native'
import { ScrollView, View } from 'react-native'

import { Menu, MenuItem } from '..'
import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'
import { Body, Title } from '../../Typography'

import { SectionItems, SortGroups } from './MenuExamples'

export const MenuOverview = () => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Меню объединяет действия или переходы между разделами. Прокрутку и
        открытие меню поверх экрана настраивает приложение.
      </Body>
    </View>
    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Текущий раздел
      </Title>
      <Menu>
        <SectionItems />
      </Menu>
      <Body paragraph size='base' style={overviewStyles.note}>
        Область нажатия — вся строка. Пока вы её удерживаете, фон меняется.
        Текущий раздел выделяет приложение.
      </Body>
      <Body paragraph size='base' style={overviewStyles.note}>
        Точка появляется только на основной иконке. Справа можно добавить
        счётчик или другой элемент.
      </Body>
      <StoryLink isStandalone to='Badge' />
    </View>
    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Группы пунктов
      </Title>
      <Menu>
        <SortGroups />
      </Menu>
      <Body paragraph size='base' style={overviewStyles.note}>
        Заголовок группы необязателен и не реагирует на нажатия. Разделитель
        можно добавить над группой или отдельным пунктом.
      </Body>
    </View>
    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Отдельный пункт
      </Title>
      <MenuItem
        disabled
        Icon={IconFileText}
        SuffixIcon={IconChevronRight}
        caption='Доступны после подписания договора'
        title='Документы'
      />
      <Body paragraph size='base' style={overviewStyles.note}>
        Пункт можно использовать вне меню. При блокировке дополнительные иконки
        заменяются замками. Основная иконка сохраняется.
      </Body>
    </View>
  </ScrollView>
)
