import { IconInfoCircle, IconSearch, IconTag } from '@tabler/icons-react-native'
import { useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'

import { StoryLink } from '../../../../../.storybook/StoryLink'
import {
  overviewFormScrollProps,
  overviewStyles,
} from '../../../../../.storybook/overviewPreset'

import { CaptionSeverity } from '../../../CaptionSeverity'
import { Body, Title } from '../../../Typography'

import { InputGroup } from '../InputGroup'
import { InputGroupAddon } from '../InputGroupAddon'

const promoTermsLabel = 'Условия'

const showPromoTerms = () =>
  Alert.alert(promoTermsLabel, 'Скидка 10% на первую доставку.')

const showOrderHint = () =>
  Alert.alert('Номер заказа', 'Номер указан в письме с подтверждением заказа.')

const orderModes = [
  { title: 'Только чтение', field: { readOnly: true } },
  { title: 'Вся группа недоступна', field: { disabled: true } },
  {
    title: 'Заблокирована только иконка подсказки',
    field: {},
    addonDisabled: true,
  },
]

export const InputGroupOverview = () => {
  const [quantity, setQuantity] = useState('0')
  const quantityError =
    quantity !== '' && !/^0*[1-9]\d*$/.test(quantity)
      ? 'Укажите целое число больше нуля'
      : undefined

  return (
    <ScrollView
      {...overviewFormScrollProps}
      contentContainerStyle={overviewStyles.content}
    >
      <View style={[overviewStyles.column, overviewStyles.sections]}>
        <View style={overviewStyles.section}>
          <Body paragraph>
            Поле можно дополнить текстом, иконкой или действием слева, справа
            или с обеих сторон.
          </Body>
          <Body paragraph size='base' style={overviewStyles.note}>
            Размеры и режимы подписи — в <StoryLink to='InputText' />.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Дополнения
          </Title>
          <View style={overviewStyles.examples}>
            <InputGroup
              label='Поиск заказа'
              leftAddon={<InputGroupAddon Icon={IconSearch} />}
              placeholder='Номер заказа'
            />
            <InputGroup
              accessibilityLabel='Масса посылки в килограммах'
              defaultValue='2,5'
              inputMode='decimal'
              label='Масса посылки'
              rightAddon='кг'
            />
            <InputGroup
              defaultValue='DELIVERY'
              floatLabel='Промокод'
              leftAddon={<InputGroupAddon Icon={IconTag} />}
              rightAddon={
                <InputGroupAddon Icon={IconInfoCircle} onPress={showPromoTerms}>
                  {promoTermsLabel}
                </InputGroupAddon>
              }
            />
          </View>
          <Body paragraph size='base' style={overviewStyles.note}>
            Иконка поиска и «кг» не реагируют на нажатие. «Условия» открывают
            подсказку. Чем шире дополнения, тем меньше места для ввода.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Действия в разных состояниях
          </Title>
          <View style={overviewStyles.examples}>
            {orderModes.map(({ title, field, addonDisabled }) => (
              <View key={title} style={overviewStyles.section}>
                <Body size='base' weight='bold'>
                  {title}
                </Body>
                <InputGroup
                  {...field}
                  accessibilityLabel={`Номер заказа, ${title}`}
                  defaultValue='248317'
                  leftAddon='№'
                  rightAddon={
                    <InputGroupAddon
                      Icon={IconInfoCircle}
                      accessibilityLabel='Где найти номер заказа'
                      disabled={addonDisabled}
                      onPress={showOrderHint}
                    />
                  }
                />
              </View>
            ))}
          </View>
          <Body paragraph size='base' style={overviewStyles.note}>
            В режиме чтения подсказку можно открыть, при блокировке группы —
            нет. Если заблокировать только иконку, номер можно изменить.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Ошибка поля
          </Title>
          <InputGroup
            accessibilityHint={quantityError}
            caption={
              quantityError ? (
                <CaptionSeverity showIcon variant='danger'>
                  {quantityError}
                </CaptionSeverity>
              ) : undefined
            }
            inputMode='numeric'
            label='Количество коробок'
            rightAddon='шт.'
            state={quantityError ? 'danger' : 'default'}
            value={quantity}
            onChangeText={setQuantity}
          />
          <Body paragraph size='base' style={overviewStyles.note}>
            Рамка ошибки охватывает поле вместе с дополнениями.
          </Body>
        </View>
      </View>
    </ScrollView>
  )
}
