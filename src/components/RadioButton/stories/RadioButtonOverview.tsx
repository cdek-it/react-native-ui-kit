import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Title } from '../../Typography'

import type { RadioButtonProps } from '../RadioButton'

import { RadioButtonGroupExample } from './RadioButtonGroupExample'
import { RadioCardGroupExample } from './RadioCardGroupExample'

export const RadioButtonOverview = ({
  onPress,
}: Pick<RadioButtonProps, 'onPress'>) => (
  <ScrollView contentContainerStyle={[overviewStyles.content, styles.content]}>
    <View style={overviewStyles.column}>
      <Body paragraph>
        Радиокнопки подходят для группы, в которой можно выбрать ровно один
        вариант.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Группа радиокнопок
      </Title>
      <View style={styles.example}>
        <Body size='base' weight='bold'>
          Без начального выбора
        </Body>
        <RadioButtonGroupExample withReset onPress={onPress} />
      </View>
      <View style={styles.example}>
        <Body size='base' weight='bold'>
          С пояснениями
        </Body>
        <RadioButtonGroupExample withCaption onPress={onPress} />
      </View>
      <Body paragraph size='base' style={styles.note}>
        Нажатие на круг или подпись выбирает вариант. Повторное нажатие не
        меняет выбор.
      </Body>
      <Body paragraph size='base' style={styles.note}>
        Готовой группы в UI Kit нет. Соберите её из отдельных RadioButton.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <View style={styles.header}>
        <Title accessibilityRole='header' level='h4'>
          Недоступные варианты
        </Title>
        <Body paragraph size='base'>
          Блокировка сохраняет выбранный вариант.
        </Body>
      </View>
      <RadioButtonGroupExample withLock onPress={onPress} />
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <View style={styles.header}>
        <Title accessibilityRole='header' level='h4'>
          Ошибка выбора
        </Title>
        <Body paragraph size='base'>
          После проверки пустой обязательной группы выделите все варианты и
          покажите одно сообщение под ними.
        </Body>
      </View>
      <RadioButtonGroupExample isRequired onPress={onPress} />
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <View style={styles.header}>
        <Title accessibilityRole='header' level='h4'>
          Составные карточки
        </Title>
        <Body paragraph size='base'>
          Составные карточки не предусмотрены DS. Это исключительный сценарий.
          Возможность сохранена на случай необходимости.
        </Body>
      </View>
      <RadioCardGroupExample onPress={onPress} />
      <Body paragraph size='base' style={styles.note}>
        RadioButton можно использовать без встроенной подписи. В этом примере
        область нажатия — вся карточка.
      </Body>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  content: { gap: semantic.dimension.space[800] },
  section: { gap: semantic.dimension.space[500] },
  header: { gap: semantic.dimension.space[100] },
  example: { gap: semantic.dimension.space[200] },
  note: { color: semantic.colorScheme.color.fg.subtle },
}))
