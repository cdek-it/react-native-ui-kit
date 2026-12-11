# ToggleSwitch

Управляемый переключатель с необязательными `label` и `caption`.

## Использование

```tsx
import { useState } from 'react'
import { ToggleSwitch } from '@cdek-it/react-native-ui-kit'

export function Notifications() {
  const [checked, setChecked] = useState(false)

  return (
    <ToggleSwitch
      checked={checked}
      onCheckedChange={setChecked}
      label='Уведомления'
      caption='Сообщать об изменении статуса заказа'
    />
  )
}
```

## Props

- `checked` — обязательное boolean-значение. Состояние меняется после обновления
  `checked` потребителем.
- `onCheckedChange` — необязательный callback, передающий следующее значение
  после нажатия.
- `label` — строка справа от переключателя. Без `label` отображается только
  переключатель.
- `caption` — подпись под `label`. Отображается при заданном `label`. Строка
  отображается серым текстом со стандартной иконкой. Для своего оформления
  передайте [CaptionSeverity](../CaptionSeverity/CaptionSeverity.md).
- `disabled` — блокирует нажатия. По умолчанию `false`.
- `loading` — показывает индикатор на дорожке напротив бегунка и блокирует
  нажатия на всю строку. По умолчанию `false`.
- `danger` — выделяет переключатель как ошибочный. По умолчанию `false`.

Пользовательский `style` объединяется с внутренним, включая callback-форму.
Нативные обработчики нажатия вызываются вместе с `onCheckedChange`.

При сохранении на сервере передайте `loading={true}`, сохранив текущее значение
`checked`. После ответа снимите `loading`. Обновите `checked` только при успехе.
При ошибке оставьте прежнее значение и покажите причину в `caption`. Запросом и
состоянием загрузки управляет экран.

Полный контракт — [ToggleSwitchProps](./types.ts).

## Доступность

Вся строка — один элемент с ролью `switch` и состояниями `checked` и `disabled`.
`label` по умолчанию задаёт доступное имя, строковый `caption` — подсказку. При
передаче готового `CaptionSeverity` задайте `accessibilityHint`, если текст
нужен скринридеру. Без `label` рекомендуется передать `accessibilityLabel` или
связать компонент с внешним текстом через `accessibilityLabelledBy` на Android.
Атрибуты доступного имени необязательны. При `loading` переключатель сообщает
состояния `busy` и `disabled`, а индикатор не озвучивается отдельно.

## Макет

[ToggleSwitch в Figma](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=19-13673&m=dev)
