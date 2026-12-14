import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Caption, Title } from '../../Typography'

import { Badge, type BadgeProps } from '../Badge'

const statuses = [
  { severity: 'primary', label: '12' },
  { severity: 'info', label: 'В пути' },
  { severity: 'success', label: 'Доставлен' },
  { severity: 'warning', label: 'Ждёт оплаты' },
  { severity: 'danger', label: 'Ошибка' },
] satisfies Array<{ severity: BadgeProps['severity']; label: string }>

const sizes = ['base', 'large', 'xlarge'] as const

export const BadgeOverview = () => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Бейдж показывает статус, количество или новое событие. Нажатие
        обрабатывает элемент, к которому прикреплён бейдж. Для самостоятельной
        метки подходит <StoryLink to='Tag' />.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Текст и цвет
      </Title>
      <View style={styles.row}>
        {statuses.map(({ severity, label }) => (
          <Badge key={severity} severity={severity}>
            {label}
          </Badge>
        ))}
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Текст занимает одну строку. Сокращения вроде «99+» задаёт приложение.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Точка
      </Title>
      <View style={styles.row}>
        <View style={styles.context}>
          <Body size='base'>Сообщения</Body>
          <Badge dot accessibilityLabel='Есть непрочитанные сообщения' />
        </View>
        <View style={styles.context}>
          <Body size='base'>Уведомления</Body>
          <Badge
            dot
            accessibilityLabel='Есть важное уведомление'
            severity='danger'
          />
        </View>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Точка отмечает новое событие без счётчика. Для скринридера укажите, о
        чём она сообщает.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Размеры
      </Title>
      <View style={styles.row}>
        {sizes.map((size) => (
          <View key={size} style={styles.example}>
            <View style={styles.context}>
              <Badge size={size}>99+</Badge>
              <Badge dot size={size} />
            </View>
            <Caption style={overviewStyles.note}>{size}</Caption>
          </View>
        ))}
      </View>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: semantic.dimension.space[300],
  },
  context: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[200],
  },
  example: { alignItems: 'center', gap: semantic.dimension.space[200] },
}))
