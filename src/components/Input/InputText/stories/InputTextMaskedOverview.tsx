import { useState } from 'react'
import { ScrollView, View } from 'react-native'

import { StoryLink } from '../../../../../.storybook/StoryLink'
import {
  overviewFormScrollProps,
  overviewStyles,
} from '../../../../../.storybook/overviewPreset'

import { CaptionSeverity } from '../../../CaptionSeverity'
import { Body, Title } from '../../../Typography'
import { InputText } from '../InputText'

import { MaskedControl, phoneMask } from './MaskedControl'

const phonePlaceholder = '+7 (___) ___-__-__'
const phoneError = 'Введите все 10 цифр номера'

const PhoneExample = ({
  withPartialNumber = false,
}: {
  readonly withPartialNumber?: boolean
}) => {
  const [focused, setFocused] = useState(false)
  const [value, setValue] = useState(withPartialNumber ? '+7 (900) 123-45' : '')
  const [complete, setComplete] = useState(false)
  const label = withPartialNumber
    ? { floatLabel: 'Телефон для уведомлений' }
    : { label: 'Телефон получателя' }
  const invalid = !focused && !!value && !complete

  return (
    <InputText
      accessibilityHint={invalid ? phoneError : undefined}
      caption={
        invalid ? (
          <CaptionSeverity showIcon variant='danger'>
            {phoneError}
          </CaptionSeverity>
        ) : undefined
      }
      {...label}
      keyboardType='phone-pad'
      placeholder={focused ? phonePlaceholder : '+7 (900) 123-45-67'}
      renderTextInput={(props) => (
        <MaskedControl
          {...props}
          mask={phoneMask}
          onMaskResult={(_, extracted) => setComplete(extracted.length === 10)}
        />
      )}
      state={invalid ? 'danger' : 'default'}
      value={value}
      onBlur={() => setFocused(false)}
      onChangeText={setValue}
      onFocus={() => setFocused(true)}
    />
  )
}

export const InputTextMaskedOverview = () => (
  <ScrollView
    {...overviewFormScrollProps}
    contentContainerStyle={overviewStyles.content}
  >
    <View style={[overviewStyles.column, overviewStyles.sections]}>
      <Body paragraph>
        К <StoryLink to='InputText' /> можно подключить маску. В этом примере
        она добавляет +7 и разделители.
      </Body>

      <PhoneExample />

      <View style={overviewStyles.section}>
        <Title accessibilityRole='header' level='h4'>
          Неполный номер
        </Title>
        <PhoneExample withPartialNumber />
        <Body paragraph size='base' style={overviewStyles.note}>
          Форма проверяет длину номера при выходе из поля.
        </Body>
      </View>
    </View>
  </ScrollView>
)
