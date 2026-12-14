import { ScrollView, View } from 'react-native'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Title } from '../../Typography'

import type { RadioButtonProps } from '../RadioButton'

import { RadioButtonGroupExample } from './RadioButtonGroupExample'
import { RadioCardGroupExample } from './RadioCardGroupExample'

export const RadioButtonOverview = ({
  onPress,
}: Pick<RadioButtonProps, 'onPress'>) => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Радиокнопки позволяют выбрать один вариант из группы.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Группа радиокнопок
      </Title>
      <View style={overviewStyles.examples}>
        <View style={overviewStyles.section}>
          <Body size='base' weight='bold'>
            Без начального выбора
          </Body>
          <RadioButtonGroupExample withReset onPress={onPress} />
        </View>
        <View style={overviewStyles.section}>
          <Body size='base' weight='bold'>
            С пояснениями
          </Body>
          <RadioButtonGroupExample withCaption onPress={onPress} />
          <StoryLink
            isStandalone
            label='Варианты CaptionSeverity'
            to='CaptionSeverity'
          />
        </View>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Нажатие на круг или подпись выбирает вариант. Повторное нажатие не
        меняет выбор.
      </Body>
      <Body paragraph size='base' style={overviewStyles.note}>
        В UI Kit нет готовой группы. Соберите её из отдельных RadioButton.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Недоступные варианты
      </Title>
      <RadioButtonGroupExample withLock onPress={onPress} />
      <Body paragraph size='base' style={overviewStyles.note}>
        Блокировка сохраняет выбранный вариант.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <View style={overviewStyles.sectionHeader}>
        <Title accessibilityRole='header' level='h4'>
          Ошибка выбора
        </Title>
        <Body paragraph size='base'>
          Если в обязательной группе ничего не выбрано, выделите все варианты и
          покажите одно сообщение под группой.
        </Body>
      </View>
      <RadioButtonGroupExample isRequired onPress={onPress} />
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <View style={overviewStyles.sectionHeader}>
        <Title accessibilityRole='header' level='h4'>
          Составные карточки
        </Title>
        <Body paragraph size='base'>
          Составные карточки не предусмотрены DS. Это исключительный сценарий.
          Возможность сохранена на случай необходимости.
        </Body>
      </View>
      <RadioCardGroupExample onPress={onPress} />
      <Body paragraph size='base' style={overviewStyles.note}>
        RadioButton можно использовать без встроенной подписи. В этом примере
        область нажатия — вся карточка.
      </Body>
    </View>
  </ScrollView>
)
