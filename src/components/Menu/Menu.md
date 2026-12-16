# Menu

Вертикальное меню из отдельных пунктов `MenuItem` и секций `MenuItemGroup`.

## Использование

```tsx
import { Menu, MenuItem, MenuItemGroup } from '@cdek-it/react-native-ui-kit'

type Section = 'orders' | 'profile' | 'addresses'
type Props = { current: Section; open: (section: Section) => void }

export function AccountMenu({ current, open }: Props) {
  return (
    <Menu>
      <MenuItem
        title='Заказы'
        selected={current === 'orders'}
        onPress={() => open('orders')}
      />
      <MenuItemGroup title='Аккаунт' separator>
        <MenuItem
          title='Профиль'
          caption='Личные данные'
          selected={current === 'profile'}
          onPress={() => open('profile')}
        />
        <MenuItem
          title='Адреса'
          selected={current === 'addresses'}
          onPress={() => open('addresses')}
        />
      </MenuItemGroup>
    </Menu>
  )
}
```

## Props

### Menu и MenuItemGroup

`Menu` задаёт фон, рамку и отступы. Передайте в `children` пункты или группы в
нужном порядке. Прокрутку, навигацию и выбор организует приложение.

`MenuItemGroup` объединяет пункты из `children`. Необязательный `title` занимает
одну строку и при нехватке места сокращается многоточием. Без заголовка под него
не резервируется место. `separator` добавляет разделитель перед всей группой. По
умолчанию разделителя нет.

Полный контракт — [MenuProps](./Menu.tsx) и
[MenuItemGroupProps](./MenuItemGroup.tsx).

### MenuItem

Можно использовать отдельно, без контейнера и группы.

- `title` — обязательный заголовок. `caption` добавляет пояснение под ним.
- `onPress` вызывается при нажатии на строку. Фон нажатия временный. Выбранный
  пункт задайте через `selected`. По умолчанию пункт не выбран.
- `Icon` — основная SVG-иконка. `badgeSeverity` добавляет к ней точку в цвете
  [BadgeSeverity](../Badge/Badge.tsx). Без `Icon` точка скрыта.
- `PrefixIcon` и `SuffixIcon` — дополнительные иконки в начале и конце строки.
  Цвет иконок зависит от состояния пункта.
- `extra` — содержимое после текста перед `SuffixIcon`, например счётчик. Чем
  шире содержимое, тем меньше места остаётся для текста.
- `separator` добавляет разделитель над пунктом за пределами области нажатия.
- `disabled` блокирует нажатия, скрывает выделение и заменяет переданные
  `PrefixIcon` и `SuffixIcon` замками. Основная иконка сохраняется.

Полный контракт — [MenuItemProps](./MenuItem.tsx).

## Доступность

Скринридер распознаёт название группы как заголовок. Нажатия на него ничего не
меняют. Каждый пункт доступен как отдельная кнопка. По умолчанию `title` задаёт
доступное имя, а `caption` — текстовое значение. Если точка или счётчик сообщают
что-то важное, включите эту информацию в `accessibilityLabel`. Состояние выбора
определяется через `selected` даже при блокировке.

## Макет

- [Меню](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-21806)
- [Заголовок группы](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-25381)
- [Обычный пункт](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-24594)
  и
  [пункт с пояснением и дополнениями](https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=16005-24612)
