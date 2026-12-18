import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { Button } from '../../Button'
import { CaptionSeverity } from '../../CaptionSeverity'
import { ToggleSwitch } from '../../ToggleSwitch'

import { RadioButton, type RadioButtonProps } from '../RadioButton'

const deliveryOptions = [
  { value: 'pickup', label: 'Самовывоз', caption: 'Сегодня, бесплатно' },
  {
    value: 'courier',
    label: 'Курьерская доставка',
    caption: 'Завтра, 350 ₽',
    longLabel: 'Доставка курьером до двери с примеркой перед оплатой',
  },
]

const deliveryError = 'Выберите способ доставки'

type ExampleProps = Pick<RadioButtonProps, 'onPress'> & {
  readonly withCaption?: boolean
  readonly withLock?: boolean
  readonly withReset?: boolean
  readonly isRequired?: boolean
}

export const RadioButtonGroupExample = ({
  onPress,
  withCaption = false,
  withLock = false,
  withReset = false,
  isRequired = false,
}: ExampleProps) => {
  const [selectedValue, setSelectedValue] = useState<string | null>(
    withLock ? 'courier' : withCaption ? 'pickup' : null
  )
  const [locked, setLocked] = useState(withLock)
  const hasError = isRequired && selectedValue === null

  return (
    <View style={styles.group}>
      <View
        accessibilityLabel='Способ доставки'
        accessibilityRole='radiogroup'
        style={styles.group}
      >
        {deliveryOptions.map(({ value, label, caption, longLabel }) => (
          <RadioButton
            caption={withCaption ? caption : undefined}
            checked={selectedValue === value}
            danger={hasError}
            disabled={locked}
            key={value}
            label={withLock && longLabel ? longLabel : label}
            onPress={(event) => {
              onPress?.(event)
              setSelectedValue(value)
            }}
          />
        ))}
      </View>
      {withLock ? (
        <ToggleSwitch
          checked={locked}
          label='Заблокировать выбор'
          onCheckedChange={setLocked}
        />
      ) : null}
      {hasError ? (
        <CaptionSeverity showIcon variant='danger'>
          {deliveryError}
        </CaptionSeverity>
      ) : null}
      {withReset ? (
        <Button
          disabled={selectedValue === null}
          label='Сбросить выбор'
          size='small'
          style={styles.reset}
          variant='text'
          onPress={() => setSelectedValue(null)}
        />
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  group: { gap: semantic.dimension.space[200] },
  reset: { alignSelf: 'flex-start' },
}))
