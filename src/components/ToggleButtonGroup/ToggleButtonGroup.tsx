import type { ScrollViewProps } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { genericMemo } from '../../utils/genericMemo'
import { ToggleButton, type ToggleButtonProps } from '../ToggleButton'

import { HorizontalAutoScroll } from './HorizontalAutoScroll'

type ToggleButtonId = string | number

export interface ToggleButtonGroupItem<
  Id extends ToggleButtonId = ToggleButtonId,
> {
  /** Уникальный идентификатор элемента в группе. */
  id: Id
  /** Видимая подпись и доступное имя кнопки. */
  label: string
  /** Иконка перед подписью. Имеет приоритет перед `imageSource`. */
  Icon?: ToggleButtonProps['Icon']
  /** Изображение перед подписью. */
  imageSource?: ToggleButtonProps['Image']
  /** Блокирует выбор этого элемента. */
  disabled?: boolean
  /** Идентификатор кнопки для автоматизации. */
  testID?: string
}

export interface ToggleButtonGroupProps<
  Id extends ToggleButtonId = ToggleButtonId,
> {
  /** Элементы в порядке отображения. */
  readonly items: ReadonlyArray<ToggleButtonGroupItem<Id>>
  /** ID выбранной кнопки. При `null` или ID вне списка выбор отсутствует. */
  readonly value: Id | null
  /** Передаёт ID нажатой доступной кнопки, в том числе уже выбранной. */
  readonly onValueChange: (id: Id) => void
  /** Смещение от начала ряда. Если не задано, группа показывает выбранную кнопку. */
  readonly initialScrollOffset?: number
  /** Передаёт смещение от начала ряда при завершении пользовательской прокрутки. */
  readonly onScrollOffsetChange?: (offset: number) => void
  /** Позволяет настроить отступы внутри прокручиваемого ряда. */
  readonly contentContainerStyle?: ScrollViewProps['contentContainerStyle']
  /** Краткое имя группы. Задайте его, если назначение ряда требует контекста. */
  readonly accessibilityLabel?: string
  /** Идентификатор прокручиваемого контейнера для автоматизации. */
  readonly testID?: string
}

const getItemKey = ({ id }: ToggleButtonGroupItem) => `${typeof id}:${id}`

interface ToggleButtonGroupControlProps<
  Id extends ToggleButtonId,
> extends ToggleButtonGroupItem<Id> {
  readonly checked: boolean
  readonly itemKey: string
  readonly onValueChange: (id: Id) => void
  readonly revealItem: (key: string) => void
}

const ToggleButtonGroupControl = genericMemo(
  <Id extends ToggleButtonId>({
    id,
    label,
    Icon,
    imageSource,
    disabled = false,
    testID,
    checked,
    itemKey,
    onValueChange,
    revealItem,
  }: ToggleButtonGroupControlProps<Id>) => (
    <ToggleButton
      accessible
      Icon={Icon}
      Image={imageSource}
      accessibilityLabel={label}
      accessibilityRole='radio'
      accessibilityState={{ checked, disabled }}
      checked={checked}
      disabled={disabled}
      label={label}
      testID={testID}
      onPress={() => {
        onValueChange(id)
        revealItem(itemKey)
      }}
    />
  )
)

/** Горизонтальная группа кнопок с управляемым одиночным выбором. */
export const ToggleButtonGroup = <Id extends ToggleButtonId>({
  items,
  value,
  onValueChange,
  contentContainerStyle,
  ...scrollProps
}: ToggleButtonGroupProps<Id>) => {
  if (items.length === 0) {
    return null
  }

  const selectedItem = items.find(({ id }) => id === value)

  return (
    <HorizontalAutoScroll
      {...scrollProps}
      accessibilityRole='radiogroup'
      contentContainerStyle={[styles.content, contentContainerStyle]}
      getKey={getItemKey}
      initialKey={selectedItem ? getItemKey(selectedItem) : undefined}
      items={items}
      renderItem={(item, itemKey, revealItem) => (
        <ToggleButtonGroupControl
          Icon={item.Icon}
          checked={item.id === value}
          disabled={item.disabled}
          id={item.id}
          imageSource={item.imageSource}
          itemKey={itemKey}
          label={item.label}
          revealItem={revealItem}
          testID={item.testID}
          onValueChange={onValueChange}
        />
      )}
      style={styles.viewport}
    />
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  viewport: { flexGrow: 0 },
  content: {
    alignItems: 'flex-start',
    columnGap: semantic.dimension.space[200],
    paddingHorizontal: semantic.dimension.space[400],
  },
}))
