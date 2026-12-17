# Toast

Toast показывает краткое уведомление поверх экрана и поддерживает действия,
которые можно выполнить до закрытия карточки.

## Использование

Разместите `ToastProvider` внутри корневых провайдеров темы и жестов
(`GestureHandlerRootView` из `react-native-gesture-handler`). Контроллер
ближайшего провайдера доступен через `useToast()`.

```tsx
import { Button, ToastProvider, useToast } from '@cdek-it/react-native-ui-kit'

const Example = () => {
  const toast = useToast()
  return (
    <Button
      label='Показать уведомление'
      onPress={() =>
        toast.show({ title: 'Адрес сохранён', severity: 'success' })
      }
    />
  )
}

export const Screen = () => (
  <ToastProvider>
    <Example />
  </ToastProvider>
)
```

Для вызовов вне React создайте контроллер один раз и передайте его провайдеру. У
каждого корня свой контроллер. Вызовы до подключения сохраняются в пределах
лимита. Для показа поверх нативного `Modal` разместите отдельный провайдер
внутри модального окна.

```tsx
import { createToast, ToastProvider } from '@cdek-it/react-native-ui-kit'
import type { ReactNode } from 'react'

export const notifications = createToast({ maxStored: 5 })

export const AppNotifications = ({ children }: { children: ReactNode }) => (
  <ToastProvider controller={notifications} maxVisible={4}>
    {children}
  </ToastProvider>
)

export const reportOffline = () =>
  notifications.show({
    title: 'Нет подключения к сети',
    dedupeKey: 'offline',
    position: 'bottom',
    severity: 'danger',
  })
```

## Параметры показа

[ToastOptions, ToastController и ToastProviderProps](./types.ts)

- `title` обязателен. `caption` добавляет подпись, `body` и `footer` принимают
  содержимое и кнопки. Действия из футера сами вызывают `dismiss(id)`.
- `severity` определяет оформление и иконку. Доступны `info` по умолчанию,
  `success`, `warning` и `danger`. Передайте `Icon` для своей иконки или
  `showTimer: true` для обратного отсчёта вместо неё.
- `duration` задаёт положительное конечное число миллисекунд, по умолчанию 5000.
  Отсчёт идёт, пока карточка видна впереди и приложение активно. Скрытые
  карточки сохраняют остаток времени.
- `closable: false` скрывает крестик. Остаются свайп в обе стороны, таймаут и
  программное закрытие. `onDismiss` получает причину один раз — `close`,
  `swipe`, `timeout`, `programmatic` или `overflow`.
- `position` выбирает независимую стопку `top` (по умолчанию) или `bottom`.
  `maxVisible` ограничивает число видимых слоёв от 1 до 4, по умолчанию 4.
  `maxStored` ограничивает число записей в каждой стопке, по умолчанию 5.
- `dedupeKey` возвращает ID уже существующей записи в любой позиции без замены
  её содержимого и сброса времени. `dismiss(id)` возвращает `true` только при
  успешном закрытии указанной записи, включая скрытую.
- При заполнении стопки новое уведомление вытесняет самое старое с обычным
  приоритетом. Если все записи имеют `priority: 'high'`, обычный вызов `show`
  возвращает `null`, а новый приоритетный вытесняет самый старый. Приоритет по
  умолчанию — `normal`.

## Самостоятельная карточка

[ToastProps](./types.ts) подходит для собственного слоя уведомлений. У
`<Toast title="Сохранено" onClose={hide} />` крестик появляется при переданном
`onClose`. Родитель управляет видимостью и может передавать `remainingMs` вместо
иконки. Карточка округляет остаток вверх до секунд и остаётся видимой при нуле.

## Доступность

Провайдер озвучивает переднюю карточку один раз. По умолчанию используются
заголовок и подпись. Передайте `accessibilityLabel`, если смысл зависит от
содержимого `body`. Для самостоятельной карточки озвучивание появления
организует родитель. Кнопка закрытия называется «Закрыть», имя меняется через
`closeAccessibilityLabel`.

Предусмотрите другой способ выполнить важное действие, если Toast исчезнет.
Пауза индикатора не продлевает срок операции на сервере.

## Макет

[Toast в Figma](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=27697-170415)
