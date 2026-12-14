import { IconMapPin } from '@tabler/icons-react-native'
import { useState } from 'react'
import { ScrollView, View } from 'react-native'

import { StoryLink } from '../../../../.storybook/StoryLink'
import {
  overviewFormScrollProps,
  overviewStyles,
} from '../../../../.storybook/overviewPreset'

import { InputText } from '../../Input'
import { ToggleSwitch } from '../../ToggleSwitch'
import { Body, Title } from '../../Typography'

import { CaptionSeverity } from '../CaptionSeverity'

const captions = [
  {
    variant: 'base',
    label: 'Нейтральное пояснение',
    text: 'Код придёт на номер получателя',
  },
  {
    variant: 'info',
    label: 'Информация',
    text: 'Для получения понадобится паспорт',
  },
  { variant: 'success', label: 'Успех', text: 'Номер телефона подтверждён' },
  {
    variant: 'warning',
    label: 'Предупреждение',
    text: 'Срок доставки может измениться',
  },
  { variant: 'danger', label: 'Ошибка', text: 'Укажите номер получателя' },
] as const

const pickupNote = 'График работы зависит от пункта выдачи'
const addressNote =
  'Проверьте адрес пункта выдачи перед оформлением заказа. В списке могут быть пункты с похожими названиями.'

export const CaptionSeverityOverview = () => {
  const [pushEnabled, setPushEnabled] = useState(true)

  return (
    <ScrollView
      {...overviewFormScrollProps}
      contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
    >
      <View style={overviewStyles.column}>
        <Body paragraph>
          Пояснение под полем или переключателем уточняет условие, сообщает об
          ошибке или подтверждает действие. Цвет и иконка передают статус.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Статусы
        </Title>
        <View style={overviewStyles.examples}>
          {captions.map(({ variant, label, text }) => (
            <View key={variant} style={overviewStyles.sectionHeader}>
              <Body size='base' weight='bold'>
                {label}
              </Body>
              <CaptionSeverity showIcon variant={variant}>
                {text}
              </CaptionSeverity>
            </View>
          ))}
        </View>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Иконка и перенос текста
        </Title>
        <View style={overviewStyles.section}>
          <CaptionSeverity>{pickupNote}</CaptionSeverity>
          <CaptionSeverity showIcon Icon={IconMapPin} variant='info'>
            {addressNote}
          </CaptionSeverity>
        </View>
        <Body paragraph size='base' style={overviewStyles.note}>
          По умолчанию иконка скрыта. Можно показать иконку статуса или свою.
          При переносе текста она остаётся у первой строки.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Пояснения по умолчанию
        </Title>
        <View style={overviewStyles.examples}>
          <InputText
            autoCapitalize='none'
            caption='Сюда придёт электронный чек'
            keyboardType='email-address'
            label='Электронная почта'
            placeholder='name@example.com'
          />
          <ToggleSwitch
            caption='Только при изменении статуса заказа'
            checked={pushEnabled}
            label='Push-уведомления'
            onCheckedChange={setPushEnabled}
          />
        </View>
        <Body paragraph size='base' style={overviewStyles.note}>
          В <StoryLink to='InputText' /> пояснение по умолчанию без иконки. В{' '}
          <StoryLink to='ToggleSwitch' />, <StoryLink to='Checkbox' /> и{' '}
          <StoryLink to='RadioButton' /> оно серое, с иконкой. Для другого
          оформления выберите статус CaptionSeverity.
        </Body>
      </View>
    </ScrollView>
  )
}
