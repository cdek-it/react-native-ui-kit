import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import {
  OverviewComparison,
  type OverviewComparisonRow,
} from '../../../../.storybook/OverviewComparison'

import { Body, Title } from '../../Typography'

import { ToggleSwitch } from '../ToggleSwitch'

const copyExamples = [
  {
    id: 'action',
    recommended: <ToggleSwitch checked label='Присылать СМС' />,
    discouraged: <ToggleSwitch checked label='Включить СМС' />,
    rule: 'Назовите, что произойдёт при включении',
    description: 'Сохраняйте одну подпись при включении и выключении.',
  },
  {
    id: 'affirmation',
    recommended: <ToggleSwitch checked={false} label='Присылать уведомления' />,
    discouraged: (
      <ToggleSwitch checked={false} label='Не присылать уведомления' />
    ),
    recommendedLabel: 'Ясно и при выключении',
    discouragedLabel: 'Двойное отрицание',
    rule: 'Пишите подписи утвердительно',
    description:
      'С отрицательной подписью выключенное состояние читается как двойное отрицание.',
  },
  {
    id: 'caption',
    recommended: (
      <ToggleSwitch
        checked
        caption='Только при задержке'
        label='СМС о заказе'
      />
    ),
    discouraged: (
      <ToggleSwitch checked caption='Сообщения о заказе' label='СМС о заказе' />
    ),
    recommendedLabel: 'Уточняет условие',
    discouragedLabel: 'Повторяет название',
    rule: 'Добавьте в пояснение новую деталь',
  },
] satisfies readonly OverviewComparisonRow[]

export const ToggleSwitchUsage = () => (
  <View style={styles.section}>
    <View style={styles.header}>
      <Title accessibilityRole='header' level='h2'>
        Как использовать
      </Title>
      <Body paragraph size='base'>
        Пишите кратко, в регистре предложения, без точки в конце. В группе
        настроек сохраняйте одинаковую структуру подписей.
      </Body>
    </View>
    <OverviewComparison rows={copyExamples} />
  </View>
)

const styles = StyleSheet.create(({ semantic }) => ({
  section: { gap: semantic.dimension.space[400] },
  header: { gap: semantic.dimension.space[100] },
}))
