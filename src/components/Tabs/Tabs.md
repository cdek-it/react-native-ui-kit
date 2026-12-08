# Tabs

Контролируемый список вкладок с анимированным индикатором выбора.

## Использование

```tsx
import { useState } from 'react'
import { Text } from 'react-native'
import { Tabs, TabPanel } from '@cdek-it/react-native-ui-kit'

export function OrdersTabs() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <>
      <Tabs
        activeIndex={activeIndex}
        layout='equal'
        items={[
          { key: 'active', label: 'Активные' },
          { key: 'archive', label: 'Завершённые' },
        ]}
        onChange={setActiveIndex}
      />
      <TabPanel activeIndex={activeIndex} index={0}>
        <Text>Активные заказы</Text>
      </TabPanel>
      <TabPanel activeIndex={activeIndex} index={1}>
        <Text>Завершённые заказы</Text>
      </TabPanel>
    </>
  )
}
```

## Props

- `items` — вкладки со стабильным уникальным `key` и текстом `label`.
  Необязательные `Icon` и `badge` добавляют иконку и неинтерактивное содержимое,
  `testID` задаёт ID кнопки. Без него сохраняется `TabItem_Container<index>`.
  `accessibilityLabel` переопределяет доступное имя, не меняя видимую подпись
- `activeIndex` — индекс выбранной вкладки
- `onChange(index)` — сообщает индекс другой нажатой вкладки. Повторное нажатие
  выбранной вкладки не вызывает callback. Выделение и индикатор меняются после
  обновления `activeIndex`
- `layout` — `content` по умолчанию задаёт ширину по содержимому, `equal`
  распределяет ширину поровну и центрирует содержимое. Подпись однострочная, при
  ограниченной ширине сокращается многоточием
- `scrollable` — разрешает горизонтальную прокрутку при переполнении, по
  умолчанию `false`. При обновлении `activeIndex` выбранная вкладка попадает в
  видимую область. Ручная прокрутка не меняет выбор
- `minTabWidth` — минимальная ширина вкладки для `layout='equal'` вместе со
  `scrollable`. Общая ширина определяется самой широкой вкладкой с учётом
  подписи, иконки, badge и отступов. `minTabWidth` позволяет увеличить эту
  ширину
- `showNavButtons` — показывает кнопки prev/next при переполнении и включённом
  `scrollable`, по умолчанию `false`. Кнопки сдвигают ленту на 80% видимой
  ширины и отключаются на соответствующем краю, выбор не меняют
- `disabled` — отключает нажатия на вкладки, кнопки навигации и ручную
  прокрутку, по умолчанию `false`
- `tabStyle` — общие стили кнопок вкладок. Позволяет менять внутренние отступы,
  минимальную высоту и другие параметры после стандартных стилей

`style` применяется к внешнему контейнеру после стандартных стилей.
`contentContainerStyle` задаёт отступы внутри ленты, которые прокручиваются
вместе с вкладками. `tabStyle` меняет отступы самих кнопок вкладок. `onLayout`
получает событие внешнего контейнера.

Чтобы лента прокручивалась до краёв экрана, разместите `Tabs` на всю ширину
экрана, а боковые отступы задайте через `contentContainerStyle`.

### Равные вкладки с прокруткой

```tsx
<Tabs
  scrollable
  showNavButtons
  activeIndex={activeIndex}
  contentContainerStyle={{ paddingHorizontal: 16 }}
  items={items}
  layout='equal'
  tabStyle={{ paddingHorizontal: 8 }}
  onChange={setActiveIndex}
/>
```

Вкладки поровну занимают доступное место. При переполнении они получают общую
ширину по самой широкой вкладке и прокручиваются. Чтобы ширина каждой вкладки
зависела от её подписи, используйте `layout='content'` вместе со `scrollable`.

`TabPanel` показывает `children`, когда его `index` совпадает с `activeIndex`, и
размонтирует содержимое при смене выбора. По умолчанию применяет фон и отступ 14
из макета. `TabPanel.style` переопределяет оформление, например
`style={{ padding: 0 }}` убирает стандартный отступ. Промежуток между списком
вкладок и панелью задаёт родитель. Панели необязательны, содержимым можно
управлять отдельно.

Полный контракт — [TabsProps](./Tabs.tsx) и
[TabPanelProps](./TabPanel/TabPanel.tsx).

## Доступность

Каждая вкладка имеет роль `tab`, имя из `label` или
`items[].accessibilityLabel`, состояния `selected` и `disabled`. Иконка, badge и
индикатор не получают отдельный фокус. Если badge содержит существенную
информацию, включите её в `accessibilityLabel` вкладки, например
`Активные, 12 заказов`. Видимый `label` при этом не меняется.

Текст масштабируется с системным шрифтом. Проверяйте длинные подписи при
увеличенном размере текста, особенно с иконками и badge в режиме `equal`.

## Макет

[Tabs в Figma](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/UI-Kit--DS--v2.1?node-id=884-7324)
