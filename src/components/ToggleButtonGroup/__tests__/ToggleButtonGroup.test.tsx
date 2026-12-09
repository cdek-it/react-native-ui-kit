import {
  fireEvent,
  render,
  screen,
  userEvent,
} from '@testing-library/react-native'
import { I18nManager, Platform, ScrollView } from 'react-native'

import { ToggleButtonGroup } from '..'

const items = [
  { id: 0, label: 'Первая', testID: 'FirstToggle' },
  { id: '0', label: 'Вторая', testID: 'SecondToggle' },
  { id: 'third', label: 'Третья', testID: 'ThirdToggle' },
  { id: 'last', label: 'Последняя', testID: 'LastToggle' },
  { id: 'disabled', label: 'Недоступная', disabled: true },
] as const

const viewportWidth = 100
const contentWidth = 320

const layout = (width: number, x = 0) => ({
  nativeEvent: { layout: { x, y: 0, width, height: 42 } },
})

const scrollEvent = (x: number) => ({
  nativeEvent: {
    contentOffset: { x, y: 0 },
    contentSize: { width: contentWidth, height: 42 },
    layoutMeasurement: { width: viewportWidth, height: 42 },
  },
})

const measureGroup = () => {
  const includeHidden = { includeHiddenElements: true }
  const group = screen.getByTestId('ToggleGroup', includeHidden)
  fireEvent(group, 'layout', layout(viewportWidth))

  const frames = [
    { testID: 'FirstToggle', start: 14, width: 62 },
    { testID: 'SecondToggle', start: 84, width: 60 },
    { testID: 'ThirdToggle', start: 152, width: 70 },
    { testID: 'LastToggle', start: 230, width: 76 },
  ]

  for (const { testID, start, width } of frames) {
    const x = I18nManager.isRTL ? contentWidth - start - width : start
    fireEvent(
      screen.getByTestId(testID, includeHidden),
      'layout',
      layout(width, x)
    )
  }

  fireEvent(group, 'contentSizeChange', contentWidth, 42)

  return group
}

describe('ToggleButtonGroup', () => {
  test('передаёт ID с исходным типом и меняет выбор после обновления value', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    const props = { items, onValueChange, testID: 'ToggleGroup' }
    const { rerender } = render(<ToggleButtonGroup {...props} value={0} />)
    measureGroup()

    await user.press(screen.getByRole('radio', { name: 'Вторая' }))

    expect(onValueChange).toHaveBeenCalledOnce()
    expect(onValueChange).toHaveBeenCalledWith('0')
    expect(screen.getByRole('radio', { checked: true })).toHaveAccessibleName(
      'Первая'
    )

    rerender(<ToggleButtonGroup {...props} value='0' />)

    expect(screen.getByRole('radio', { checked: true })).toHaveAccessibleName(
      'Вторая'
    )

    rerender(<ToggleButtonGroup {...props} value={null} />)

    expect(screen.queryByRole('radio', { checked: true })).toBeNull()
  })

  test('повторно передаёт ID выбранного элемента', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    render(
      <ToggleButtonGroup
        items={items}
        testID='ToggleGroup'
        value={0}
        onValueChange={onValueChange}
      />
    )
    measureGroup()

    await user.press(screen.getByRole('radio', { checked: true }))

    expect(onValueChange).toHaveBeenCalledOnce()
    expect(onValueChange).toHaveBeenCalledWith(0)
    expect(screen.getByRole('radio', { checked: true })).toHaveAccessibleName(
      'Первая'
    )
  })

  test('передаёт состояние недоступности и блокирует выбор недоступного элемента', async () => {
    const user = userEvent.setup()
    const onValueChange = jest.fn()
    render(
      <ToggleButtonGroup
        items={items}
        value={null}
        onValueChange={onValueChange}
      />
    )

    await user.press(
      screen.getByRole('radio', { name: 'Недоступная', disabled: true })
    )

    expect(onValueChange).not.toHaveBeenCalled()
  })
})

describe('ToggleButtonGroup — прокрутка', () => {
  const scrollTo = jest
    .spyOn(ScrollView.prototype, 'scrollTo')
    .mockImplementation(() => undefined)
  const layoutDirection = jest.replaceProperty(I18nManager, 'isRTL', false)
  const platform = jest.replaceProperty(Platform, 'OS', 'ios')
  const props = {
    items: items.slice(0, -1),
    onValueChange: jest.fn(),
    testID: 'ToggleGroup',
  }

  beforeEach(() => {
    layoutDirection.replaceValue(false)
    platform.replaceValue('ios')
    scrollTo.mockClear()
  })

  afterAll(() => {
    layoutDirection.restore()
    platform.restore()
    scrollTo.mockRestore()
  })

  test('сразу показывает прокрученный ряд при первом появлении', () => {
    render(<ToggleButtonGroup {...props} value='third' />)

    expect(
      screen.getByTestId('ToggleGroup', { includeHiddenElements: true })
    ).not.toBeVisible()

    measureGroup()

    const group = screen.getByTestId('ToggleGroup')

    expect(group).toBeVisible()
    expect(group).toHaveProp('contentOffset', { x: 122, y: 0 })
  })

  test('показывает выбранный элемент при первом layout и сохраняет позицию при внешней смене выбора', () => {
    const onScrollOffsetChange = jest.fn()
    const scrollProps = { ...props, onScrollOffsetChange }
    const { rerender } = render(
      <ToggleButtonGroup {...scrollProps} items={[]} value='third' />
    )

    expect(screen.queryByTestId('ToggleGroup')).toBeNull()

    rerender(<ToggleButtonGroup {...scrollProps} value='third' />)
    const group = measureGroup()

    fireEvent(group, 'momentumScrollEnd', scrollEvent(122))

    expect(group).toHaveProp('contentOffset', { x: 122, y: 0 })
    expect(onScrollOffsetChange).not.toHaveBeenCalled()

    rerender(<ToggleButtonGroup {...scrollProps} value={0} />)
    const updatedGroup = measureGroup()

    expect(updatedGroup).toHaveProp('contentOffset', { x: 122, y: 0 })
    expect(scrollTo).not.toHaveBeenCalled()
  })

  test('показывает выбранный элемент у конца ряда в RTL до первого события прокрутки', () => {
    layoutDirection.replaceValue(true)
    render(<ToggleButtonGroup {...props} value='last' />)
    const group = measureGroup()

    expect(group).toHaveProp('contentOffset', { x: 206, y: 0 })
  })

  test('ждёт обновления ширины ряда, чтобы показать выбранную кнопку', () => {
    render(<ToggleButtonGroup {...props} value='third' />)
    const includeHidden = { includeHiddenElements: true }
    const group = screen.getByTestId('ToggleGroup', includeHidden)

    fireEvent(group, 'layout', layout(viewportWidth))
    fireEvent(group, 'contentSizeChange', 160, 42)
    fireEvent(
      screen.getByTestId('ThirdToggle', includeHidden),
      'layout',
      layout(70, 152)
    )

    expect(group).not.toBeVisible()

    fireEvent(group, 'contentSizeChange', contentWidth, 42)

    expect(group).toBeVisible()
    expect(group).toHaveProp('contentOffset', { x: 122, y: 0 })
  })

  test.each([
    { os: 'ios', rtl: false, offset: 0, x: 0 },
    { os: 'ios', rtl: false, offset: 45, x: 45 },
    { os: 'ios', rtl: true, offset: 45, x: 45 },
    { os: 'android', rtl: true, offset: 45, x: 175 },
  ] as const)(
    'отдаёт приоритет сохранённому смещению $offset ($os, RTL: $rtl)',
    ({ os, rtl, offset, x }) => {
      platform.replaceValue(os)
      layoutDirection.replaceValue(rtl)
      render(
        <ToggleButtonGroup
          {...props}
          initialScrollOffset={offset}
          value='third'
        />
      )
      const group = measureGroup()

      expect(group).toHaveProp('contentOffset', { x, y: 0 })
    }
  )

  test('восстанавливает сохранённый 0 у начала ряда в RTL', () => {
    layoutDirection.replaceValue(true)
    render(
      <ToggleButtonGroup {...props} initialScrollOffset={0} value='last' />
    )
    const group = screen.getByTestId('ToggleGroup', {
      includeHiddenElements: true,
    })

    fireEvent.scroll(group, scrollEvent(0))
    measureGroup()

    expect(group).toHaveProp('contentOffset', { x: 0, y: 0 })
  })

  test('показывает частично видимую кнопку при нажатии и передаёт итоговое смещение', async () => {
    const user = userEvent.setup()
    const onScrollOffsetChange = jest.fn()
    render(
      <ToggleButtonGroup
        {...props}
        value={0}
        onScrollOffsetChange={onScrollOffsetChange}
      />
    )
    const group = measureGroup()

    await user.press(screen.getByRole('radio', { name: 'Вторая' }))
    fireEvent(group, 'momentumScrollEnd', scrollEvent(44))

    expect(scrollTo).toHaveBeenCalledWith({ x: 44, animated: true })
    expect(onScrollOffsetChange.mock.calls).toStrictEqual([[44]])
  })

  test.each([
    { name: 'LTR', rtl: false, dragEndX: 40, momentumEndX: 65 },
    { name: 'RTL', rtl: true, dragEndX: 180, momentumEndX: 155 },
  ])(
    'передаёт смещение от начала ряда после отпускания и инерции ($name)',
    ({ rtl, dragEndX, momentumEndX }) => {
      layoutDirection.replaceValue(rtl)
      const onScrollOffsetChange = jest.fn()
      render(
        <ToggleButtonGroup
          {...props}
          value={0}
          onScrollOffsetChange={onScrollOffsetChange}
        />
      )
      const group = measureGroup()

      fireEvent(group, 'scrollEndDrag', scrollEvent(dragEndX))
      fireEvent(group, 'momentumScrollBegin', scrollEvent(dragEndX))
      fireEvent(group, 'momentumScrollEnd', scrollEvent(momentumEndX))

      // iOS может повторить событие при снятии ряда с окна.
      fireEvent(group, 'momentumScrollEnd', scrollEvent(momentumEndX))

      expect(onScrollOffsetChange.mock.calls).toStrictEqual([[40], [65]])
    }
  )
})
