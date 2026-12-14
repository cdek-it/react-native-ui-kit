import { useState } from 'react'
import { ScrollView, useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Button } from '../../Button'
import { Body, Title } from '../../Typography'

import { Dialog } from '../Dialog'
import { DialogActions } from '../DialogActions'
import { DialogComponent } from '../DialogComponent'
import { DialogHeader } from '../DialogHeader'

import { DialogInputExample } from './DialogInputExample'

const homeAddress = 'Лесная улица, 18'
const officeAddress = 'Садовая улица, 5'

const deliveryTerms = [
  'До передачи заказа курьеру проверьте имя и телефон получателя. По этому номеру курьер свяжется с ним в день доставки.',
  'В адресе укажите корпус, подъезд, этаж и квартиру. Код домофона можно добавить в комментарии к заказу.',
  'Если вход со двора, добавьте ориентир или кратко опишите путь от ближайшей улицы. Это поможет курьеру найти нужный вход.',
  'Получатель может выбрать подходящий интервал доставки из доступных в карточке заказа.',
  'Статус отправления и время доставки можно проверить в карточке заказа. Об изменении интервала придёт уведомление.',
  'Попросите получателя проверить целостность упаковки при встрече с курьером.',
]

export const DialogOverview = () => {
  const { height } = useWindowDimensions()
  const [activeDialog, setActiveDialog] = useState<
    'delivery' | 'confirmation' | null
  >(null)
  const [officeSelected, setOfficeSelected] = useState(false)
  const address = officeSelected ? officeAddress : homeAddress
  const nextAddress = officeSelected ? homeAddress : officeAddress
  const close = () => setActiveDialog(null)

  return (
    <ScrollView
      contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
      keyboardShouldPersistTaps='handled'
    >
      <View style={overviewStyles.column}>
        <Body paragraph>
          Диалог подходит для одной задачи, например смены адреса. Длинную форму
          лучше вынести на отдельный экран.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <View style={overviewStyles.sectionHeader}>
          <Title accessibilityRole='header' level='h4'>
            Модальное окно
          </Title>
          <Body paragraph size='base'>
            Окно открывается в центре с отступами от краёв. Фон затемнён и
            недоступен.
          </Body>
        </View>
        <View style={overviewStyles.examples}>
          <View style={overviewStyles.sectionHeader}>
            <Button
              label='Посмотреть условия доставки'
              style={styles.trigger}
              variant='secondary'
              onPress={() => setActiveDialog('delivery')}
            />
            <Body paragraph size='base' style={overviewStyles.note}>
              На маленьком экране нижняя часть окна может не поместиться.
              Прокрутку настраивает приложение. Здесь прокручивается только
              текст, а заголовок и кнопка остаются на месте.
            </Body>
            <Body paragraph size='base' style={overviewStyles.note}>
              Закрыть окно можно крестиком, кнопкой «Понятно» или нажатием на
              фон.
            </Body>
          </View>
          <View style={overviewStyles.sectionHeader}>
            <Button
              label='Изменить адрес'
              style={styles.trigger}
              variant='secondary'
              onPress={() => setActiveDialog('confirmation')}
            />
            <Body paragraph size='base' style={overviewStyles.note}>
              Здесь нажатие на фон отключено. «Изменить» обновит адрес ниже,
              «Отмена» сохранит прежний.
            </Body>
            <Body paragraph size='base' style={overviewStyles.note}>
              Для обоих действий используется <StoryLink to='Button' />. Кнопки
              делят ширину поровну. Если подписи не помещаются или шрифт
              увеличен вдвое и более, кнопки встают друг под другом в том же
              порядке.
            </Body>
          </View>
        </View>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <View style={overviewStyles.sectionHeader}>
          <Title accessibilityRole='header' level='h4'>
            Встроенное окно
          </Title>
          <Body paragraph size='base'>
            Ту же карточку можно встроить в экран без затемнения и блокировки
            остальных элементов.
          </Body>
        </View>
        <DialogComponent
          header={<DialogHeader severity='success' title='Адрес доставки' />}
        >
          <Body paragraph>{address}</Body>
        </DialogComponent>
        <Body paragraph size='base' style={overviewStyles.note}>
          Заголовок занимает одну строку и обрезается многоточием. Важные детали
          поместите в основной текст.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Диалог с полем ввода
        </Title>
        <DialogInputExample />
        <Body paragraph size='base' style={overviewStyles.note}>
          Диалог сам не поднимается над клавиатурой. В этом примере приложение
          сдвигает окно вверх, чтобы <StoryLink to='InputText' /> и кнопка
          оставались видны.
        </Body>
      </View>

      <Dialog
        footer={
          <DialogActions
            actions={[
              {
                key: 'done',
                label: 'Понятно',
                variant: 'primary',
                onPress: close,
              },
            ]}
          />
        }
        header={
          <DialogHeader
            severity='info'
            title='Условия доставки'
            onClose={close}
          />
        }
        visible={activeDialog === 'delivery'}
        onClose={close}
      >
        <ScrollView
          nestedScrollEnabled
          contentContainerStyle={overviewStyles.section}
          style={styles.dialogBody(height)}
        >
          {deliveryTerms.map((term) => (
            <Body paragraph key={term}>
              {term}
            </Body>
          ))}
        </ScrollView>
      </Dialog>

      <Dialog
        closeOnBackdropPress={false}
        footer={
          <DialogActions
            actions={[
              {
                key: 'cancel',
                label: 'Отмена',
                variant: 'tertiary',
                onPress: close,
              },
              {
                key: 'confirm',
                label: 'Изменить',
                variant: 'primary',
                onPress: () => {
                  setOfficeSelected(!officeSelected)
                  close()
                },
              },
            ]}
          />
        }
        header={<DialogHeader severity='warning' title='Изменить адрес?' />}
        visible={activeDialog === 'confirmation'}
        onClose={close}
      >
        <Body paragraph>Новый адрес доставки — {nextAddress}.</Body>
      </Dialog>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  trigger: { alignSelf: 'flex-start' },
  dialogBody: (screenHeight: number) => ({
    flexGrow: 0,
    flexShrink: 1,
    maxHeight: screenHeight / 2,
  }),
})
