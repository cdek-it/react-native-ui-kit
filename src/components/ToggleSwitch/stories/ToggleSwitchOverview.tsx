import { type ReactNode, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { SET_CURRENT_STORY } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'

import {
  OverviewComparison,
  type OverviewComparisonRow,
} from '../../../../.storybook/OverviewComparison'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { CaptionSeverity } from '../../CaptionSeverity'
import { Body, Title } from '../../Typography'

import { ToggleSwitch } from '../ToggleSwitch'
import type { ToggleSwitchProps } from '../types'

import { ToggleSwitchUsage } from './ToggleSwitchUsage'

const openCaptionSeverity = () => {
  addons
    .getChannel()
    .emit(SET_CURRENT_STORY, {
      storyId: 'typography-captionseverity--caption-severity',
    })
}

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
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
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
    <View style={[overviewStyles.column, styles.column]}>
      <Body paragraph>
        Переключатель включает или выключает одну настройку, например
        уведомления о доставке. Изменение применяется без кнопки «Сохранить».
      </Body>

      <OverviewSection
        description='По умолчанию пояснение серое, со значком «!» в кружке. Статус и
            иконку можно настроить.'
        title='Подпись и пояснение'
      >
        <View>
          <SettingExample label='Сообщать о новых предложениях (без caption)' />
          <SettingExample
            isInitiallyEnabled
            caption='Только при изменении статуса доставки'
            label='Присылать уведомления о заказах'
          />

          <SettingExample
            isInitiallyEnabled
            caption={
              // eslint-disable-next-line react-native/no-raw-text
              <CaptionSeverity variant='danger'>
                Недоступно при выключенных уведомлениях
              </CaptionSeverity>
            }
            label='Присылать уведомления о заказах'
          />
        </View>
        <View style={styles.sectionHeader}>
          <Body
            accessibilityRole='link'
            size='base'
            style={styles.link}
            onPress={openCaptionSeverity}
          >
            Открыть компонент подписи CaptionSeverity →
          </Body>
        </View>
        <Body size='base' style={styles.note}>
          Нажатие в любом месте строки меняет значение. Перетаскивание бегунка
          не поддерживается. Пояснение отображается только вместе с подписью.
        </Body>
      </OverviewSection>

      <OverviewSection
        description='При выключении группы вложенные настройки сохраняют свои значения.'
        title='Группа переключателей'
      >
        <NotificationSettingsExample />
        <Body paragraph size='base' style={styles.note}>
          Готовой группы в UI Kit нет. Соберите её из отдельных ToggleSwitch.
        </Body>
      </OverviewSection>

      <OverviewSection title='Асинхронное сохранение'>
        <View style={styles.phases}>
          <View style={styles.phase}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Ожидание ответа сервера
            </Body>
            <Body paragraph size='base' style={styles.note}>
              Сразу покажите новое значение и заблокируйте переключатель до
              ответа сервера. Это предотвратит повторные запросы.
            </Body>
            <ToggleSwitch
              checked
              disabled
              accessibilityState={{ busy: true }}
              label='СМС о заказе'
            />
          </View>
          <View style={styles.phase}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Откат после ошибки
            </Body>
            <Body paragraph size='base' style={styles.note}>
              Верните прежнее значение и сразу покажите сообщение об ошибке,
              чтобы откат не выглядел как несработавшее нажатие.
            </Body>
            <OverviewComparison rows={errorExamples} />
          </View>
        </View>
      </OverviewSection>

      <ToggleSwitchUsage />
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  column: { gap: semantic.dimension.space[600] },
  section: { gap: semantic.dimension.space[200] },
  sectionHeader: { gap: semantic.dimension.space[100] },
  note: { color: semantic.colorScheme.color.fg.subtle },
  link: { textDecorationLine: 'underline' },
  settings: {
    paddingHorizontal: semantic.dimension.space[300],
    paddingTop: semantic.dimension.space[300],
    paddingBottom: semantic.dimension.space[100],
    borderWidth: semantic.dimension.borderWidth[100],
    borderColor: semantic.colorScheme.color.border.neutral.default,
    borderRadius: semantic.dimension.borderRadius[300],
  },
  channels: { paddingStart: semantic.dimension.space[700] },
  phases: { gap: semantic.dimension.space[400] },
  phase: { gap: semantic.dimension.space[150] },
}))
