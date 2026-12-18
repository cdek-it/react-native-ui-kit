import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { Body } from '../../Typography'

import { Checkbox, type CheckboxProps } from '../Checkbox'

const orderStatuses = [
  { value: 'accepted', label: 'Заказ принят' },
  { value: 'in-transit', label: 'Заказ передан курьеру' },
  { value: 'delivered', label: 'Заказ доставлен' },
]

type ExampleProps = Pick<CheckboxProps, 'onCheckedChange' | 'onPress'>

export const CheckboxGroupExample = ({
  onCheckedChange,
  onPress,
}: ExampleProps) => {
  const [selectedValues, setSelectedValues] = useState(['in-transit'])
  const allSelected = selectedValues.length === orderStatuses.length
  const partlySelected = selectedValues.length > 0 && !allSelected

  return (
    <View style={styles.root}>
      <View style={styles.summary}>
        <Checkbox
          checked={allSelected}
          indeterminate={partlySelected}
          label='Выбрать всё'
          onCheckedChange={(checked) => {
            onCheckedChange?.(checked)
            setSelectedValues(
              checked ? orderStatuses.map(({ value }) => value) : []
            )
          }}
          onPress={onPress}
        />
        <Body color='secondary' size='base'>
          {selectedValues.length} из {orderStatuses.length}
        </Body>
      </View>
      <View style={styles.group}>
        {orderStatuses.map(({ value, label }) => (
          <Checkbox
            checked={selectedValues.includes(value)}
            key={value}
            label={label}
            onCheckedChange={(checked) => {
              onCheckedChange?.(checked)
              setSelectedValues((values) =>
                checked
                  ? [...values, value]
                  : values.filter((selected) => selected !== value)
              )
            }}
            onPress={onPress}
          />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  root: {
    gap: semantic.dimension.space[200],
    padding: semantic.dimension.space[300],
    borderWidth: semantic.dimension.borderWidth[100],
    borderColor: semantic.colorScheme.color.border.neutral.default,
    borderRadius: semantic.dimension.borderRadius[300],
  },
  summary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: semantic.dimension.space[200],
  },
  group: {
    gap: semantic.dimension.space[200],
    paddingStart: semantic.dimension.space[300],
  },
}))
