# CaptionSeverity

Подпись с визуальным статусом и необязательной SVG-иконкой.

## Использование

```tsx
import { CaptionSeverity } from '@cdek-it/react-native-ui-kit'

export function DeliveryNotice() {
  return (
    <CaptionSeverity showIcon variant='warning'>
      Срок доставки может измениться
    </CaptionSeverity>
  )
}
```

## Props

- `children` — содержимое подписи.
- `variant` — оформление и стандартная иконка. Доступны `base` (по умолчанию),
  `info`, `success`, `warning` и `danger`.
- `showIcon` — показывает иконку. По умолчанию `false`.
- `Icon` — SVG для замены стандартной иконки. Для показа нужен `showIcon`.
- `style` — стиль контейнера подписи.

Полный контракт — [CaptionSeverityProps](./CaptionSeverity.tsx).

## Доступность

Подпись озвучивается одним текстовым элементом. Иконка декоративная. Если
подпись уже входит в подсказку интерактивного родителя, можно передать
`accessible={false}`.

## Макет

[CaptionSeverity в Figma](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/?node-id=25178-77704)
