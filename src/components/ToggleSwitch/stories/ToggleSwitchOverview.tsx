import { type ReactNode, useEffect, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import {
  OverviewComparison,
  type OverviewComparisonRow,
} from '../../../../.storybook/OverviewComparison'
import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { CaptionSeverity } from '../../CaptionSeverity'
import { Body, Title } from '../../Typography'

import { ToggleSwitch } from '../ToggleSwitch'
import type { ToggleSwitchProps } from '../types'

const reminderCaption = 'За час до доставки'

const FailedSetting = ({ message }: { readonly message: string }) => (
  <ToggleSwitch
    danger
    accessibilityHint={message}
    caption={
      <CaptionSeverity showIcon variant='danger'>
        {message}
      </CaptionSeverity>
    }
    checked={false}
    label='СМС о заказе'
  />
)

const errorExamples = [
  {
    id: 'error-message',
    recommended: (
      <FailedSetting message='Не удалось включить СМС. Нет связи с сервером.' />
    ),
    discouraged: <FailedSetting message='Ошибка' />,
    rule: 'Назовите, какое изменение не сохранилось',
    description: 'Если причина известна, добавьте её.',
    layout: 'stacked',
  },
] satisfies readonly OverviewComparisonRow[]

const OverviewSection = ({
  title,
  description,
  children,
}: {
  readonly title: string
  readonly description?: string
  readonly children: ReactNode
}) => (
  <View style={overviewStyles.section}>
    <View style={overviewStyles.sectionHeader}>
      <Title accessibilityRole='header' level='h4'>
        {title}
      </Title>
      {description ? (
        <Body paragraph size='base'>
          {description}
        </Body>
      ) : null}
    </View>
    {children}
  </View>
)

const SettingExample = ({
  isInitiallyEnabled = false,
  ...props
}: Pick<ToggleSwitchProps, 'accessibilityHint' | 'label' | 'caption'> & {
  readonly isInitiallyEnabled?: boolean
}) => {
  const [checked, setChecked] = useState(isInitiallyEnabled)

  return (
    <ToggleSwitch {...props} checked={checked} onCheckedChange={setChecked} />
  )
}

const SavingSetting = ({
  label,
  isInitiallyEnabled = false,
}: {
  readonly label: string
  readonly isInitiallyEnabled?: boolean
}) => {
  const [checked, setChecked] = useState(isInitiallyEnabled)
  const [pending, setPending] = useState<boolean>()

  useEffect(() => {
    if (pending === undefined) return

    const timer = setTimeout(() => {
      setChecked(pending)
      setPending(undefined)
    }, 2000)

    return () => clearTimeout(timer)
  }, [pending])

  return (
    <ToggleSwitch
      checked={checked}
      label={label}
      loading={pending !== undefined}
      onCheckedChange={setPending}
    />
  )
}

const NotificationSettingsExample = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)
  const [pushEnabled, setPushEnabled] = useState(true)
  const [emailEnabled, setEmailEnabled] = useState(false)

  return (
    <View style={styles.settings}>
      <ToggleSwitch
        checked={notificationsEnabled}
        label='Уведомления об изменении статуса заказа и сроков доставки'
        onCheckedChange={setNotificationsEnabled}
      />
      <View style={styles.channels}>
        <ToggleSwitch
          checked={pushEnabled}
          disabled={!notificationsEnabled}
          label='Пуш-уведомления'
          onCheckedChange={setPushEnabled}
        />
        <ToggleSwitch
          checked={emailEnabled}
          disabled={!notificationsEnabled}
          label='Электронная почта'
          onCheckedChange={setEmailEnabled}
        />
      </View>
    </View>
  )
}

export const ToggleSwitchOverview = () => (
  <ScrollView contentContainerStyle={overviewStyles.content}>
    <View style={[overviewStyles.column, overviewStyles.sections]}>
      <Body paragraph>
        Переключатель меняет одну настройку без кнопки «Сохранить».
      </Body>

      <OverviewSection
        description='Пояснение доступно только с подписью. По умолчанию оно серое, с иконкой. Статус и иконку можно изменить.'
        title='Подпись и пояснение'
      >
        <View>
          <SettingExample label='Сообщать о новых предложениях' />
          <SettingExample
            isInitiallyEnabled
            caption='Только при изменении статуса доставки'
            label='Присылать уведомления о заказах'
          />

          <SettingExample
            isInitiallyEnabled
            caption={
              <CaptionSeverity showIcon variant='info'>
                {reminderCaption}
              </CaptionSeverity>
            }
            label='Напоминать о приезде курьера'
          />
        </View>
        <StoryLink
          isStandalone
          label='Варианты CaptionSeverity'
          to='CaptionSeverity'
        />
        <Body paragraph size='base' style={overviewStyles.note}>
          Нажатие в любом месте строки меняет значение. Перетаскивание бегунка
          не поддерживается.
        </Body>
      </OverviewSection>

      <OverviewSection
        description='Когда уведомления выключены, настройки каналов недоступны, но их значения сохраняются.'
        title='Группа переключателей'
      >
        <NotificationSettingsExample />
        <Body paragraph size='base' style={overviewStyles.note}>
          В UI Kit нет готовой группы. Соберите её из отдельных ToggleSwitch.
        </Body>
      </OverviewSection>

      <OverviewSection title='Асинхронное сохранение'>
        <View style={overviewStyles.examples}>
          <View style={overviewStyles.section}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Ожидание ответа сервера
            </Body>
            <View>
              <SavingSetting label='СМС о заказе' />
              <SavingSetting isInitiallyEnabled label='Письма о заказе' />
            </View>
            <Body paragraph size='base' style={overviewStyles.note}>
              Нажмите на переключатель. Пока идёт загрузка, повторные нажатия
              заблокированы. Бегунок сдвинется только после успешного ответа
              сервера.
            </Body>
          </View>
          <View style={overviewStyles.section}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Ошибка сохранения
            </Body>
            <Body paragraph size='base' style={overviewStyles.note}>
              Оставьте прежнее значение и объясните причину ошибки. Иначе
              покажется, что нажатие не сработало.
            </Body>
            <OverviewComparison rows={errorExamples} />
          </View>
        </View>
      </OverviewSection>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  settings: {
    paddingHorizontal: semantic.dimension.space[300],
    paddingTop: semantic.dimension.space[300],
    paddingBottom: semantic.dimension.space[100],
    borderWidth: semantic.dimension.borderWidth[100],
    borderColor: semantic.colorScheme.color.border.neutral.default,
    borderRadius: semantic.dimension.borderRadius[300],
  },
  channels: { paddingStart: semantic.dimension.space[700] },
}))
