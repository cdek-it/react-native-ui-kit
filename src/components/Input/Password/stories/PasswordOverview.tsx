import { useState } from 'react'
import { ScrollView, View } from 'react-native'

import { StoryLink } from '@/storybook/StoryLink'
import {
  overviewFormScrollProps,
  overviewStyles,
} from '@/storybook/overviewPreset'

import { CaptionSeverity } from '../../../CaptionSeverity'
import { Body, Title } from '../../../Typography'

import { Password } from '../Password'

const minPasswordLength = 8

export const PasswordOverview = () => {
  const [newPassword, setNewPassword] = useState('atlas')
  const passwordError =
    newPassword.length > 0 && newPassword.length < minPasswordLength
      ? `Введите не менее ${minPasswordLength} символов`
      : undefined

  return (
    <ScrollView
      {...overviewFormScrollProps}
      contentContainerStyle={overviewStyles.content}
    >
      <View style={[overviewStyles.column, overviewStyles.sections]}>
        <View style={overviewStyles.section}>
          <Body paragraph>
            Однострочное поле для пароля. По умолчанию пароль скрыт. При смене
            видимости введённый текст сохраняется.
          </Body>
          <Body paragraph size='base' style={overviewStyles.note}>
            Подписи, размеры и состояния — в <StoryLink to='InputText' />.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <Password
            autoComplete='current-password'
            defaultValue='Vesna-2026'
            label='Пароль'
            placeholder='Введите пароль'
            textContentType='password'
          />
          <Body paragraph size='base' style={overviewStyles.note}>
            Кнопка показа пароля доступна по умолчанию. Очистку можно включить
            независимо от неё.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Чтение и блокировка
          </Title>
          <View style={overviewStyles.examples}>
            <View style={overviewStyles.section}>
              <Password
                readOnly
                defaultValue='Atlas-27'
                label='Пароль от Wi-Fi'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                В режиме чтения пароль можно показать.
              </Body>
            </View>
            <View style={overviewStyles.section}>
              <Password
                disabled
                defaultValue='Atlas-27'
                label='Пароль от Wi-Fi'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                В отключённом поле кнопка показа недоступна.
              </Body>
            </View>
          </View>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Проверка пароля
          </Title>
          <Password
            accessibilityHint={passwordError}
            autoComplete='new-password'
            caption={
              passwordError ? (
                <CaptionSeverity showIcon variant='danger'>
                  {passwordError}
                </CaptionSeverity>
              ) : undefined
            }
            label='Новый пароль'
            state={passwordError ? 'danger' : 'default'}
            textContentType='newPassword'
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <Body paragraph size='base' style={overviewStyles.note}>
            В примере форма проверяет длину пароля. Встроенного индикатора
            надёжности нет.
          </Body>
        </View>
      </View>
    </ScrollView>
  )
}
