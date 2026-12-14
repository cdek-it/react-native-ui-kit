import { IconUser } from '@tabler/icons-react-native'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Caption, Title } from '../../Typography'

import { Tag, type TagProps } from '../Tag'

const examples = [
  { severity: 'primary', text: 'Экспресс' },
  { severity: 'secondary', text: 'Архив' },
  { severity: 'info', text: 'В пути' },
  { severity: 'success', text: 'Доставлен' },
  { severity: 'warning', text: 'Задержка' },
  { severity: 'danger', text: 'Ошибка' },
] satisfies Array<Pick<TagProps, 'severity' | 'text'>>

export const TagOverview = () => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Тег — самостоятельная метка категории или статуса. Для счётчика на
        другом элементе подходит <StoryLink to='Badge' />.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Цвет и иконка
      </Title>
      <View style={styles.row}>
        {examples.map(({ severity, text }) => (
          <View key={severity} style={styles.example}>
            <Tag severity={severity} text={text} />
            <Caption style={overviewStyles.note}>{severity}</Caption>
          </View>
        ))}
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Вариант задаёт цвет и иконку. Тег не реагирует на нажатие. Для действия
        используйте <StoryLink label='кнопку' to='Button' />.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Форма и оформление
      </Title>
      <View style={styles.row}>
        <Tag rounded severity='info' text='Документы' />
        <Tag severity='secondary' showIcon={false} text='Прочее' />
        <Tag Icon={IconUser} text='Отправитель' />
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        У любого варианта можно полностью скруглить углы, скрыть иконку или
        заменить её своей.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Длинная подпись
      </Title>
      <Tag
        severity='warning'
        text='Требуется подтверждение адреса доставки получателем'
      />
      <Body paragraph size='base' style={overviewStyles.note}>
        У тега один размер. Ширина зависит от содержимого. Если места мало,
        подпись обрезается с многоточием.
      </Body>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: semantic.dimension.space[350],
  },
  example: { alignItems: 'center', gap: semantic.dimension.space[100] },
}))
