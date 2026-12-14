import { IconCircleCheck } from '@tabler/icons-react-native'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Title } from '../../Typography'

import { Button } from '../Button'
import { ButtonSeverity } from '../ButtonSeverity'
import type { ButtonSeverityProps } from '../types'

const severityExamples = [
  {
    severity: 'info',
    title: 'Info',
    description: 'Показывает подробности или справку.',
    label: 'Показать условия',
  },
  {
    severity: 'success',
    title: 'Success',
    description: 'Подтверждает положительный результат.',
    label: 'Подтвердить получение',
  },
  {
    severity: 'warning',
    title: 'Warning',
    description: 'Позволяет продолжить после предупреждения.',
    label: 'Продолжить без проверки',
  },
  {
    severity: 'danger',
    title: 'Danger',
    description: 'Запускает необратимое действие.',
    label: 'Удалить черновик',
  },
] satisfies ReadonlyArray<{
  severity: ButtonSeverityProps['severity']
  title: string
  description: string
  label: string
}>

const appearanceExamples = [
  { appearance: 'filled', description: 'С заливкой' },
  { appearance: 'outlined', description: 'С обводкой' },
  { appearance: 'text', description: 'Текстовая' },
] satisfies ReadonlyArray<{
  appearance: NonNullable<ButtonSeverityProps['appearance']>
  description: string
}>

export const ButtonSeverityOverview = () => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Сначала выберите, насколько заметной должна быть кнопка. Затем подберите
        цвет по смыслу действия.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <View style={overviewStyles.sectionHeader}>
        <Title accessibilityRole='header' level='h4'>
          Оформление
        </Title>
        <Body paragraph size='base'>
          Заливка выделяет главное действие. Для менее заметного подойдут
          обводка или текст без фона.
        </Body>
      </View>
      <View style={overviewStyles.examples}>
        {appearanceExamples.map(({ appearance, description }) => (
          <View key={appearance} style={styles.example}>
            <Body size='base'>{description}</Body>
            <ButtonSeverity
              appearance={appearance}
              label='Подтвердить получение'
              severity='success'
            />
          </View>
        ))}
      </View>
      <Body size='base' style={overviewStyles.note}>
        Размеры те же, что у <StoryLink to='Button' />. По умолчанию — base.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Смысл действия
      </Title>
      <View style={overviewStyles.examples}>
        {severityExamples.map(({ severity, title, description, label }) => (
          <View key={severity} style={styles.example}>
            <View style={overviewStyles.sectionHeader}>
              <Body size='base' weight='bold'>
                {title}
              </Body>
              <Body paragraph size='base'>
                {description}
              </Body>
            </View>
            <ButtonSeverity label={label} severity={severity} />
          </View>
        ))}
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Для обычного действия подойдёт <StoryLink to='Button' />, для перехода —{' '}
        <StoryLink label='ссылка' to='Anchor' />.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Сочетание с обычной кнопкой
      </Title>
      <View style={styles.pair}>
        <ButtonSeverity label='Удалить' severity='danger' />
        <Button label='Отмена' variant='tertiary' />
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Перед удалением объясните последствия и дайте возможность отменить
        действие. Акцент оставьте на одной кнопке.
      </Body>
    </View>
    <View style={[overviewStyles.column, overviewStyles.section]}>
      <View style={overviewStyles.sectionHeader}>
        <Title accessibilityRole='header' level='h4'>
          Текст и иконка
        </Title>
        <Body paragraph size='base'>
          Иконку можно поставить до или после текста или оставить без подписи.
        </Body>
      </View>
      <View style={styles.example}>
        <ButtonSeverity
          Icon={IconCircleCheck}
          label='Подтвердить получение'
          severity='success'
        />
        <ButtonSeverity
          Icon={IconCircleCheck}
          iconPosition='postfix'
          label='Подтвердить получение'
          severity='success'
        />
        <ButtonSeverity
          iconOnly
          Icon={IconCircleCheck}
          accessibilityLabel='Подтвердить получение'
          severity='success'
        />
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Иконку выбирают отдельно от цвета. Кнопке без подписи нужны{' '}
        <StoryLink label='подсказка' to='Tooltip' /> и доступное имя. Нажатие
        работает по всей площади кнопки.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Состояния
      </Title>
      <View style={styles.example}>
        <Body size='base' weight='bold'>
          Загрузка
        </Body>
        <ButtonSeverity
          loading
          Icon={IconCircleCheck}
          label='Подтвердить получение'
          severity='success'
        />
        <Body paragraph size='base' style={overviewStyles.note}>
          Индикатор загрузки заменяет иконку. Повторные нажатия заблокированы.
          Подпись задаёт экран.
        </Body>
      </View>
      <View style={styles.example}>
        <Body size='base' weight='bold'>
          Недоступное действие
        </Body>
        <ButtonSeverity disabled label='Подтвердить заказ' severity='success' />
        <Body paragraph size='base' style={overviewStyles.note}>
          Подскажите, как сделать действие доступным. Например, «Сначала
          выберите заказ».
        </Body>
      </View>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  example: { alignItems: 'flex-start', gap: semantic.dimension.space[200] },
  pair: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: semantic.dimension.space[350],
  },
}))
