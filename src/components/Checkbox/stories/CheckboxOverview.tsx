import { useState } from 'react'
import { ScrollView, View } from 'react-native'

import { StoryLink } from '../../../../.storybook/StoryLink'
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
      <View style={overviewStyles.section}>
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
      <View style={overviewStyles.section}>
        <View style={overviewStyles.sectionHeader}>
          <Body size='base' weight='bold'>
            Ошибка обязательной группы
          </Body>
          <Body paragraph size='base' style={overviewStyles.note}>
            Если ничего не выбрано, выделите все флажки и покажите одно
            сообщение под группой.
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
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Флажком подтверждают согласие в форме. В списке можно отметить несколько
        пунктов независимо друг от друга.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Подпись и пояснение
      </Title>
      <View style={overviewStyles.section}>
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
      <Body paragraph size='base' style={overviewStyles.note}>
        Нажатие в любом месте строки меняет выбор.
      </Body>
      <StoryLink
        isStandalone
        label='Варианты CaptionSeverity'
        to='CaptionSeverity'
      />
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <View style={overviewStyles.sectionHeader}>
        <Title accessibilityRole='header' level='h4'>
          Группа флажков
        </Title>
        <Body paragraph size='base'>
          Минус у «Выбрать всё» означает, что отмечена часть пунктов.
        </Body>
      </View>
      <CheckboxGroupExample
        onCheckedChange={onCheckedChange}
        onPress={onPress}
      />
      <Body paragraph size='base' style={overviewStyles.note}>
        В UI Kit нет готовой группы. Соберите её из отдельных Checkbox.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Недоступное состояние
      </Title>
      <View style={overviewStyles.section}>
        <Checkbox checked disabled label='Сообщать о статусе заказа' />
        <Checkbox disabled label='Сообщать о новых предложениях' />
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        При блокировке выбор сохраняется.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Проверка выбора
      </Title>
      <View style={overviewStyles.examples}>
        <RequiredSelectionExamples />
      </View>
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
      <CheckboxCardGroupExample
        onCheckedChange={onCheckedChange}
        onPress={onPress}
      />
      <Body paragraph size='base' style={overviewStyles.note}>
        Checkbox можно использовать без встроенной подписи. В этом примере
        область нажатия — вся карточка.
      </Body>
    </View>
  </ScrollView>
)
