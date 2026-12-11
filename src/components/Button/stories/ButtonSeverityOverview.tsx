import { IconCircleCheck } from '@tabler/icons-react-native'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Title } from '../../Typography'

import { ButtonSeverity } from '../ButtonSeverity'
import type { ButtonSeverityProps } from '../types'

const severityExamples = [
  {
    severity: 'info',
    title: 'Info',
    description: 'Информационное действие.',
    label: 'Показать условия',
  },
  {
    severity: 'success',
    title: 'Success',
    description: 'Положительный акцент при подтверждении.',
    label: 'Подтвердить получение',
  },
  {
    severity: 'warning',
    title: 'Warning',
    description: 'Действие, перед которым важно обратить внимание на риск.',
    label: 'Продолжить без проверки',
  },
  {
    severity: 'danger',
    title: 'Danger',
    description: 'Удаление, отзыв или другое необратимое действие.',
    label: 'Удалить черновик',
  },
] satisfies ReadonlyArray<{
  severity: ButtonSeverityProps['severity']
  title: string
  description: string
  label: string
}>

const appearanceExamples = [
  { appearance: 'filled', description: 'Самый заметный акцент' },
  { appearance: 'outlined', description: 'Акцент с обводкой' },
  { appearance: 'text', description: 'Лёгкий акцент' },
] satisfies ReadonlyArray<{
  appearance: NonNullable<ButtonSeverityProps['appearance']>
  description: string
}>

export const ButtonSeverityOverview = () => (
  <ScrollView contentContainerStyle={[overviewStyles.content, styles.content]}>
    <View style={overviewStyles.column}>
      <Body paragraph>
        ButtonSeverity выделяет действие по его смыслу. Цвет помогает понять
        назначение кнопки до нажатия.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Смысл действия
      </Title>
      {severityExamples.map(({ severity, title, description, label }) => (
        <View key={severity} style={styles.example}>
          <View style={styles.textBlock}>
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
      <Body paragraph size='base' style={styles.note}>
        Для нейтрального действия используйте обычную кнопку. Для перехода
        используйте ссылку.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <View style={styles.textBlock}>
        <Title accessibilityRole='header' level='h4'>
          Оформление
        </Title>
        <Body paragraph size='base'>
          У одного и того же действия может быть разная заметность в зависимости
          от его роли на экране.
        </Body>
      </View>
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
      <Body size='base' style={styles.note}>
        Размер кнопки по умолчанию — базовый.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <View style={styles.textBlock}>
        <Title accessibilityRole='header' level='h4'>
          Текст и иконка
        </Title>
        <Body paragraph size='base'>
          Иконка уточняет действие. Её можно поставить перед текстом, после
          текста или показать отдельно.
        </Body>
      </View>
      <View style={styles.examples}>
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
      <Body paragraph size='base' style={styles.note}>
        Иконка настраивается отдельно от цвета. Для кнопки с одной иконкой
        задайте доступное имя действия. Нажатие работает по всей площади кнопки.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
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
        <Body paragraph size='base' style={styles.note}>
          Во время загрузки кнопка блокирует повторные нажатия. Лоудер занимает
          место иконки. Подпись задаёт экран.
        </Body>
      </View>
      <View style={styles.example}>
        <Body size='base' weight='bold'>
          Недоступное действие
        </Body>
        <ButtonSeverity disabled label='Подтвердить заказ' severity='success' />
        <Body paragraph size='base' style={styles.note}>
          Если действие можно разблокировать, подскажите следующий шаг.
          Например, «Сначала выберите заказ».
        </Body>
      </View>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  content: { gap: semantic.dimension.space[800] },
  section: { gap: semantic.dimension.space[500] },
  example: { gap: semantic.dimension.space[200], alignItems: 'flex-start' },
  textBlock: { gap: semantic.dimension.space[100] },
  examples: { gap: semantic.dimension.space[200], alignItems: 'flex-start' },
  note: { color: semantic.colorScheme.color.fg.subtle },
}))
