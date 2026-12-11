import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { CaptionSeverity } from '../../CaptionSeverity'
import { Body, Title } from '../../Typography'

import { Checkbox, type CheckboxProps } from '../Checkbox'

import { CheckboxCardGroupExample } from './CheckboxCardGroupExample'
import { CheckboxGroupExample } from './CheckboxGroupExample'

const CheckboxExample = ({
  isInitiallyChecked = false,
  ...props
}: Pick<CheckboxProps, 'caption' | 'label'> & {
  readonly isInitiallyChecked?: boolean
}) => {
  const [checked, setChecked] = useState(isInitiallyChecked)

  return <Checkbox {...props} checked={checked} onCheckedChange={setChecked} />
}

const consentError = 'Подтвердите согласие с условиями доставки'
const contactGroupError = 'Отметьте хотя бы один вариант'

const RequiredSelectionExamples = () => {
  const [consent, setConsent] = useState(false)
  const [phone, setPhone] = useState(false)
  const [email, setEmail] = useState(false)
  const hasContactGroupError = !phone && !email

  return (
    <>
      <View style={styles.list}>
        <Body size='base' weight='bold'>
          Ошибка одного флажка
        </Body>
        <Checkbox
          accessibilityHint={consent ? undefined : consentError}
          caption={
            consent ? undefined : (
              <CaptionSeverity showIcon variant='danger'>
                {consentError}
              </CaptionSeverity>
            )
          }
          checked={consent}
          danger={!consent}
          label='Согласен с условиями доставки'
          onCheckedChange={setConsent}
        />
      </View>
      <View style={styles.list}>
        <View style={styles.header}>
          <Body size='base' weight='bold'>
            Ошибка обязательной группы
          </Body>
          <Body paragraph size='base' style={styles.note}>
            Ошибка относится ко всей группе. Выделите все варианты и покажите
            одно сообщение под ними.
          </Body>
        </View>
        <Body size='base' weight='bold'>
          Как с вами связаться?
        </Body>
        <Checkbox
          checked={phone}
          danger={hasContactGroupError}
          label='По телефону'
          onCheckedChange={setPhone}
        />
        <Checkbox
          checked={email}
          danger={hasContactGroupError}
          label='По почте'
          onCheckedChange={setEmail}
        />
        {hasContactGroupError ? (
          <CaptionSeverity showIcon variant='danger'>
            {contactGroupError}
          </CaptionSeverity>
        ) : null}
      </View>
    </>
  )
}

export const CheckboxOverview = ({
  onCheckedChange,
  onPress,
}: Pick<CheckboxProps, 'onCheckedChange' | 'onPress'>) => (
  <ScrollView contentContainerStyle={[overviewStyles.content, styles.content]}>
    <View style={overviewStyles.column}>
      <Body paragraph>
        Флажок подходит для независимого выбора, согласия или выбора нескольких
        пунктов из списка.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Подпись и пояснение
      </Title>
      <View style={styles.list}>
        <CheckboxExample
          isInitiallyChecked
          label='Присылать уведомления о заказах'
        />
        <CheckboxExample
          caption='Курьер позвонит получателю за час до приезда'
          label='Позвонить перед доставкой'
        />
        <CheckboxExample label='Присылать уведомления об изменениях даты и времени доставки' />
      </View>
      <Body paragraph size='base' style={styles.note}>
        Нажатие на флажок или любую часть его подписи меняет выбор.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Группа флажков
      </Title>
      <CheckboxGroupExample
        onCheckedChange={onCheckedChange}
        onPress={onPress}
      />
      <Body paragraph size='base' style={styles.note}>
        Готовой группы в UI Kit нет. Соберите её из отдельных Checkbox.
      </Body>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <View style={styles.header}>
        <Title accessibilityRole='header' level='h4'>
          Недоступное состояние
        </Title>
        <Body paragraph size='base'>
          При блокировке флажок сохраняет своё значение.
        </Body>
      </View>
      <View style={styles.list}>
        <Checkbox checked disabled label='О статусе заказа' />
        <Checkbox disabled label='О новых предложениях' />
      </View>
    </View>

    <View style={[overviewStyles.column, styles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Проверка выбора
      </Title>
      <RequiredSelectionExamples />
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
      <CheckboxCardGroupExample
        onCheckedChange={onCheckedChange}
        onPress={onPress}
      />
      <Body paragraph size='base' style={styles.note}>
        Checkbox можно использовать без встроенной подписи. В этом примере
        область нажатия — вся карточка.
      </Body>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  content: { gap: semantic.dimension.space[800] },
  section: { gap: semantic.dimension.space[500] },
  header: { gap: semantic.dimension.space[100] },
  list: { gap: semantic.dimension.space[200] },
  note: { color: semantic.colorScheme.color.fg.subtle },
}))
