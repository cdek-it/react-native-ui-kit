# Миграция UI Kit

## Переход с 1.x на 2.0

Для запуска приложения с текущей сборкой 2.0 начните с раздела о совместимости.
Затем обновите общие обёртки и переходите на новые компоненты по одному экрану.
До выпуска 2.0 проверьте, что приложение больше не зависит от устаревших
свойств.

### Минимальные изменения для совместимости

В корне `@cdek-it/react-native-ui-kit` имена `InputText` и `InputGroup` теперь
принадлежат новым компонентам. Чтобы сохранить прежние свойства и поведение,
перенесите старые поля и их типы в отдельный импорт.

```tsx
import {
  InputGroup,
  InputText,
  type InputTextBaseProps,
} from '@cdek-it/react-native-ui-kit/legacy'
```

Оставьте `InputOtp`, `InputSwitch` и остальные компоненты в корневом импорте.
Если на одном экране нужны оба поколения полей, задайте старому компоненту
псевдоним при импорте, например `InputText as LegacyInputText`. Обновите
реэкспорты и моки полей в Jest. Если `moduleNameMapper` обходит `exports`
пакета, добавьте точное правило для `/legacy` перед общим правилом или уберите
лишнее перенаправление.

| Если в 1.x используется          | Что изменить                                                                                                                                                                                                                                   |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Checkbox`, `RadioButton`        | Замените `state="danger"` на `danger`, для переменного состояния передайте `danger={state === 'danger'}`. Уберите `state="default"`, `accessible`, `role`, `accessibilityRole` и `aria-checked`. Роль и состояние выбора задаёт сам компонент. |
| `InputOtp`                       | Уберите `inputMode`. Поле принимает цифры. Ссылку на поле по-прежнему передавайте в `inputRef`.                                                                                                                                                |
| `Skeleton`                       | Перенесите собственный `onLayout` на обёртку. Компонент измеряет себя для анимации.                                                                                                                                                            |
| `Badge` с явным размером в 1.4.x | Замените `small` на `base`, `medium` на `large`, а прежний `large` на `xlarge`. Без `size` сохранится наименьший размер.                                                                                                                       |

**При переходе с 1.4.x проверьте размер Badge.** Значение `size="large"`
по-прежнему проходит проверку типов, но теперь соответствует среднему размеру.
Проверьте также значения из конфигураций и с сервера.

**Проверьте поведение [Tabs](./src/components/Tabs/Tabs.md).** Сохраните
`items`, `activeIndex` и `onChange(index)`. Повторное нажатие на выбранную
вкладку больше не вызывает `onChange`. Если оно обновляло данные или возвращало
список к началу, предусмотрите отдельное действие. У `TabPanel` появились фон и
внутренние отступы. Если отступ уже задаёт экран, уберите дублирование через
`style={{ padding: 0 }}` на панели.

### Переход на новые поля

Возвращайте импорты обновлённых полей в корень пакета. Для обёрток используйте
`InputTextProps` или `InputGroupProps`. Варианты подписи образуют объединение
типов, поэтому дополнительные свойства задавайте пересечением, например
`type FieldProps = InputTextProps & { fieldId: string }`.

| В 1.x                                              | В новых полях                                                                                                                                                                                                                   |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `floatLabel` и `placeholder="Телефон"`             | Передайте `floatLabel="Телефон"`. В `placeholder` можно оставить пример ввода. Для подписи над полем используйте `label`, для поля без подписи оставьте только `placeholder`. С `label` доступна нажимаемая иконка `labelInfo`. |
| `inputRef`                                         | Передайте `ref` самому полю. Внутри `renderTextInput` сохраните `inputRef` и передайте его в `ref` нативного поля. Для адаптера маски используйте `RenderTextInputArgs`.                                                        |
| `containerStyle`, `style`                          | Объедините стили внешнего контейнера в `style`. Для текста ввода используйте `inputStyle`.                                                                                                                                      |
| `size="medium"` или число                          | Замените `medium` на `base`. Вместо числа подберите `small`, `base`, `large` или `xlarge`. При `floatLabel` размер не влияет на высоту и шрифт.                                                                                 |
| `editable={false}`                                 | Выберите `readOnly`, если действия рядом с полем остаются доступны, или `disabled` для полной блокировки.                                                                                                                       |
| `clearButtonMode`, `clearButtonAccessibilityLabel` | Замените `clearButtonMode` на `clearable`. В `InputText`, `InputGroup` и `Password` сохраните `clearButtonAccessibilityLabel`. Если свойство не задано или передана пустая строка, скринридер озвучит «Очистить поле».          |
| `InputGroup.left`, `InputGroup.right`              | Передайте строку или элемент в `leftAddon` и `rightAddon`. Для действия используйте `InputGroupAddon` с `Icon` и `onPress`. Блокировку собственного интерактивного элемента синхронизируйте с группой.                          |
| `secureTextEntry="toggleable"`                     | Используйте `Password`. Показ пароля доступен по умолчанию. Чтобы пароль всегда оставался скрытым, задайте `toggleMask={false}`. Для очистки включите `clearable`.                                                              |

У полей ввода сохраните `state="danger"` и передавайте сообщение через
`caption`. В этом примере форма проверяет телефон и передаёт ошибку полю с
плавающей подписью.

```tsx
import { CaptionSeverity, InputText } from '@cdek-it/react-native-ui-kit'

type PhoneProps = {
  value: string
  onChangeText: (value: string) => void
  error?: string
}

export const Phone = ({ value, onChangeText, error }: PhoneProps) => (
  <InputText
    clearable
    caption={
      error ? (
        <CaptionSeverity showIcon variant='danger'>
          {error}
        </CaptionSeverity>
      ) : undefined
    }
    floatLabel='Телефон'
    keyboardType='phone-pad'
    placeholder='+7 900 000-00-00'
    state={error ? 'danger' : 'default'}
    value={value}
    onChangeText={onChangeText}
  />
)
```

Подробнее о [режимах подписи](./src/components/Input/InputText/InputText.md),
[дополнениях](./src/components/Input/InputGroup/InputGroup.md) и
[паролях](./src/components/Input/Password/Password.md).

### Кнопки, индикаторы и типографика

Эти замены можно выполнять постепенно, пока в пакете есть переходные свойства.

| Компонент                                   | Как обновить                                                                                                                                                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`, `ButtonSeverity`                  | Замените `shape="circle"` на `rounded`, `shape="square"` уберите. У обычной `Button` сохраните `variant`.                                                                                                                                    |
| `ButtonSeverity`                            | Замените `variant="basic"` на `appearance="filled"`. Для `outlined` и `text` перенесите значение в `appearance`. Сохраните `severity`.                                                                                                       |
| `ButtonBadge`                               | Перейдите на `Button` с `badge={<Badge severity="danger">3</Badge>}`. Для точки используйте `<Badge dot severity="danger" />`. Перенесите `badgeLabel` и `badgeSeverity` в `Badge`.                                                          |
| [Avatar](./src/components/Avatar/Avatar.md) | Замените `normal` на `base`. Размеры `base`, `large` и `xlarge` теперь равны 32, 40 и 56. Для прежних габаритов передайте число 28, 35 или 49. Вместо `showBadge` передавайте `badge` условно. Проверьте место для внешней обводки и бейджа. |
| `Badge`, `Tag`                              | Замените `severity="basic"` на `severity="primary"`. У `Tag` можно сохранить `secondary`.                                                                                                                                                    |
| `ProgressSpinner`                           | Замените `sm`, `md`, `lg` и `xl` соответственно на `small`, `base`, `large` и `xlarge`.                                                                                                                                                      |
| `Body`                                      | Замените `base` на `size="base"`. Для `base={false}` оставьте размер по умолчанию `lg`. У остальных текстовых компонентов сохраните прежние свойства.                                                                                        |

Для кнопок с `iconOnly` задайте `accessibilityLabel`. В текущей сборке тип ещё
допускает кнопку без имени. Если бейдж передаёт важное количество или статус,
включите их в имя кнопки.

У `Avatar` свойство `style` применяется к внутреннему контейнеру. Для
изображения по-прежнему можно передать `source`. При ошибке загрузки приложение
само задаёт замену через `onError`. Без `accessibilityLabel` или `aria-label`
скринридер пропускает аватар вместе с бейджем. Если аватар внутри `Pressable`,
укажите имя и смысл бейджа у родителя.

### Выбор и переключение

- Вместо `InputSwitch` используйте `ToggleSwitch` с `checked`, `onCheckedChange`
  и `disabled`. На время запроса включите `loading`. Меняйте `checked` только
  после успеха. При отказе сохраните прежнее значение и покажите причину ошибки.
- У `Checkbox` обновляйте значение в `onCheckedChange(next)`. Если оставляете
  `onPress`, не переключайте в нём значение повторно. У `RadioButton` выбор
  по-прежнему задаёт родитель через `checked` и `onPress`.
- У `Checkbox`, `RadioButton` и `ToggleSwitch` для подписи используйте `label`.
  Строка в `caption` даёт серое пояснение с иконкой. Для другого оформления
  передайте `CaptionSeverity`.
- Для независимых фильтров оставьте отдельные `ToggleButton`. Для выбора одного
  варианта используйте `ToggleButtonGroup` с `items`, `value` и
  `onValueChange(id)`. Пустому выбору соответствует `null`. У `SelectButton`
  сохраните `selectedIndex` и `onPress(index)`.
- У `Tabs` ширина по умолчанию зависит от содержимого. Для равных вкладок
  задайте `layout="equal"`, для прокрутки длинной ленты включите `scrollable`.
  Прокрутка не меняет выбор. Данные, которые нужны после переключения, храните
  вне `TabPanel`, поскольку её содержимое размонтируется.

### Диалоги, сообщения и подсказки

- У [Dialog](./src/components/Dialog/Dialog.md) замените `isVisible` на
  `visible`. В `onClose` обновляйте состояние экрана. Если нажатие на фон не
  должно закрывать окно, задайте `closeOnBackdropPress={false}`. Действия после
  окончания анимации оставьте в `onHideComplete`.
- В `Dialog` и `DialogComponent` вместо `body={Content}` вложите `<Content />` в
  компонент. Замените `footer={Footer}` на `footer={<Footer />}`. Стандартные
  действия можно собрать через `DialogActions`.
- У `Message` скрывайте сообщение в приложении по `onTimerFinish`. Положительный
  `timerValue` заменяет иконку таймером.
- Для `Tooltip` оберните экран в `TooltipProvider`. Если подсказка привязана к
  иконке подписи поля, передайте одну ссылку в `labelInfo.iconRef` и
  `Tooltip.anchorRef`.

### Компоненты без обязательных замен

Для `Accordion`, `Chip`, `Divider`, `ProgressBar`, `Rating` и `Slider` можно
сохранить текущие вызовы. При переходе с 1.4.x можно оставить
`ToggleButton.numberOfLines` для ограничения числа строк подписи.

`ListBase` и `ListItemBaseProps` помечены как устаревшие и остаются в пакете.
Для пунктов меню используйте `MenuItem` и `MenuItemProps`.

У [меню](./src/components/Menu/Menu.md) прежние импорты `MenuItemTemplate` и
`MenuItemTemplateProps` продолжают работать. Для перехода на новые имена
замените их на `MenuItem` и `MenuItemProps`. Свойства и обработчики сохраняются,
включая `selected` и `onPress`.

Для общего оформления оберните пункты в `Menu`. Для секций с заголовком
используйте `MenuItemGroup`. Проверьте отступы в своих обёртках, чтобы они не
складывались со встроенными. Цвет иконок определяется состоянием пункта,
устаревший `iconColor` можно убрать.

### Тема и проверка перехода

В `ThemeContextProvider` замените `fonts={{ primary, secondary }}` на
`fonts={{ heading: primary, base: secondary }}`. В стилях и тестах замените
`fonts.primary` и `fonts.secondary` на `fonts.fontFamily.heading` и
`fonts.fontFamily.base`. Для новых стилей используйте токены `semantic`,
`components` и `fonts` из темы.

После обновления последней формы удалите импорты и временные моки `/legacy`.
Проверьте типы и тесты приложения, затем пройдите ввод, очистку, маски,
переключение вкладок и закрытие диалогов на iOS и Android. Сверьте обе темы и
увеличенный системный шрифт.

## Миграция на Unistyles V3

Стили переведены на `react-native-unistyles`. UI kit предоставляет провайдер и
хуки для настройки темы и шрифтов, а стили создаются через API `unistyles`.

### Настройка темы и шрифтов

Оберните приложение в `ThemeContextProvider`. Через `initialTheme` задаётся
начальная тема, через `fonts` — используемые семейства шрифтов:

```tsx
import {
  ThemeContextProvider,
  ThemeVariant,
} from '@cdek-it/react-native-ui-kit'

export const Root = () => (
  <ThemeContextProvider
    fonts={{ heading: 'MyFont', base: 'MySecondaryFont' }}
    initialTheme={ThemeVariant.Light}
  >
    <App />
  </ThemeContextProvider>
)
```

Провайдер не принимает пользовательские объекты тем. Он настраивает
зарегистрированные внутри UI kit темы `light` и `dark`.

### `useFonts`

Для получения настроенных шрифтов используйте экспортируемый UI kit хук:

```tsx
import { useFonts } from '@cdek-it/react-native-ui-kit'

const fonts = useFonts()
```

Или прямо в стилях через `StyleSheet.create(...)`:

```tsx
import { StyleSheet } from 'react-native-unistyles'

const styles = StyleSheet.create(({ fonts }) => ({
  title: { fontFamily: fonts.fontFamily.heading },
}))
```

### Чтение и переключение темы

Для чтения и переключения темы используйте публичные хуки UI kit:

```tsx
import {
  ThemeVariant,
  useChangeTheme,
  useTheme,
} from '@cdek-it/react-native-ui-kit'

const theme = useTheme()
const changeTheme = useChangeTheme()

changeTheme(ThemeVariant.Dark)
```

`ThemeContextProvider` не хранит тему и шрифты в React Context: `ThemeContext`
имеет значение `null`, а источником состояния остаётся Unistyles.

### `makeStyles` — removed

Используйте `StyleSheet.create(...)`:

```tsx
import { StyleSheet } from 'react-native-unistyles'

const styles = StyleSheet.create(({ semantic }) => ({
  container: {
    backgroundColor: semantic.colorScheme.color.bg.surface.default.default,
  },
}))
```

`makeStyles` использует `useUnistyles()`, что вызывает React-ререндеры при смене
темы. `StyleSheet.create(...)` — нативный путь, обновляет стили **без**
ререндеров.

UI kit не реэкспортирует `StyleSheet`, `useUnistyles`, `UnistylesRuntime` и
`withUnistyles`. Если они нужны приложению напрямую, импортируйте их из
`react-native-unistyles`.

## ESLint Правила для Unistyles

Три обязательных ESLint правила защищают от потери скрытого `unistyles` payload:

### ⛔ `unistyles/no-spread-unistyles` (error)

**Проблема**: Spread оператор теряет скрытый payload unistyles, что приводит к
потере темы и реактивности при её смене.

```typescript
// ❌ Неправильно — payload теряется
const myStyle = { ...styles.button }
const btn = { ...styles.button, marginTop: 10 }
Object.assign({}, styles.button)
const { button, text } = styles

// ✅ Правильно — payload сохранится
const myStyle = styles.button
style={[styles.button, { marginTop: 10 }]}
style={[styles.button, isActive && styles.buttonActive]}
```

### ⛔ `unistyles/no-unistyles-in-worklet` (error)

**Проблема**: Worklet функции (`useAnimatedStyle`, `runOnJS`, `withSpring`)
передаются в native код и не могут захватить весь unistyles объект. Нужно
вытащить примитивы.

```typescript
// ❌ Неправильно — styles целиком в worklet
const animStyle = useAnimatedStyle(() => ({ color: styles.text.color }))

// ✅ Правильно — примитив вытащен перед worklet
const color = styles.text.color
const animStyle = useAnimatedStyle(() => ({
  color, // Теперь это просто строка
}))
```

### ⚠️ `unistyles/no-spread-icon-styles` (warn)

Рекомендуется передавать явные props для Icon компонентов вместо spread.

```typescript
// ❌ Не рекомендуется
<Icon {...styles.icon} />

// ✅ Рекомендуется
const color = styles.icon.color
const width = styles.icon.width
<Icon width={width} height={24} color={color} />
```

### Почему это важно

`react-native-unistyles` добавляет скрытый payload в каждый объект из
`StyleSheet.create()`. Этот payload содержит информацию о:

- **Активной теме** (light/dark)
- **Responsive breakpoint** (размер экрана)
- **Unistyles runtime configuration**

Если потерять payload, нативная часть больше не сможет:

- Применить правильную тему
- Обновить стиль при смене темы/breakpoint
- Корректно интерпретировать значения

Подробнее:
[ESLint Rules for Unistyles](./configs/eslint/rules/unistyles/README.md)

## Babel конфигурация

Для получения нативного обновления стилей без React-ререндеров:

1. Используйте `StyleSheet.create(...)`.
2. Добавьте `autoProcessPaths` в Babel-конфиг вашего приложения.

Это нужно потому, что UI kit подключается из `node_modules`, а `unistyles` по
умолчанию не обрабатывает такие файлы.

Пример для приложения-потребителя:

```js
module.exports = function (api) {
  api.cache(true)

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'react-native-unistyles/plugin',
        { root: 'src', autoProcessPaths: ['@cdek-it/react-native-ui-kit'] },
      ],
    ],
  }
}
```

Если Babel plugin у вас уже настроен, достаточно добавить путь
`@cdek-it/react-native-ui-kit` в существующий `autoProcessPaths`.

Документация:

- [useUnistyles](https://www.unistyl.es/v3/references/use-unistyles/)
- [StyleSheet](https://www.unistyl.es/v3/references/stylesheet/)
- [Babel plugin](https://www.unistyl.es/v3/other/babel-plugin/)
