# ToggleButtonGroup

Горизонтальный ряд кнопок для управляемого одиночного выбора.

## Использование

```tsx
import { useState } from 'react'
import { ToggleButtonGroup } from '@cdek-it/react-native-ui-kit'

const items = [
  { id: 'parcels', label: 'Посылки' },
  { id: 'shopping', label: 'Шопинг' },
]

function OrderTypeFilter() {
  const [value, setValue] = useState('parcels')

  return (
    <ToggleButtonGroup
      accessibilityLabel='Тип заказа'
      items={items}
      value={value}
      onValueChange={setValue}
    />
  )
}
```

## Props

- `items` содержит подписи и уникальные строковые или числовые ID. Для элемента
  можно задать `Icon`, `imageSource`, `disabled` и `testID`. Иконка имеет
  приоритет перед изображением.
- `value` задаёт выбранный ID. При `null` или ID вне списка выбор отсутствует.
  `onValueChange` получает ID при каждом нажатии доступной кнопки, включая
  повторное. Выделение меняется после обновления `value`.
- `initialScrollOffset` применяется при первом показе. Значение `0` открывает
  начало ряда. Без сохранённого смещения группа показывает выбранную кнопку.
  `onScrollOffsetChange` передаёт смещение от начала ряда после жеста, инерции
  или прокрутки к нажатой кнопке.
- `contentContainerStyle` переопределяет отступы ряда. По умолчанию по краям 14
  dp, между кнопками 8 dp.

[Типы компонента](./ToggleButtonGroup.tsx)

## Доступность

У каждой кнопки отдельный фокус, роль `radio`, доступное имя из подписи и
состояния выбора и недоступности. Иконки и изображения декоративные. Задайте
`accessibilityLabel`, если ряду нужно пояснение.

## Макет

[Состояния ToggleButton в Figma](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=174-1363)
