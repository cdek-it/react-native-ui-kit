import { fireEvent, render, userEvent } from '@testing-library/react-native'
import { ScrollView } from 'react-native'

import { Tabs } from '..'

const mockScrollTo = jest.spyOn(ScrollView.prototype, 'scrollTo')

const items = [
  { key: 'first', label: 'Первая', testID: 'FirstTab' },
  { key: 'second', label: 'Вторая', testID: 'SecondTab' },
  { key: 'third', label: 'Третья', testID: 'ThirdTab' },
]

const layout = (width: number, x = 0) => ({
  nativeEvent: { layout: { x, y: 0, width, height: 52 } },
})

describe('Tabs — прокрутка', () => {
  test('сохраняет ручную позицию после добавления вкладки в конец списка', () => {
    const props = {
      scrollable: true,
      activeIndex: 0,
      items,
      onChange: jest.fn(),
    }
    const screen = render(<Tabs {...props} />)
    fireEvent(screen.getByTestId('TabsTrack'), 'layout', layout(200))
    fireEvent(screen.getByTestId('TabsViewport'), 'layout', layout(200))
    fireEvent(screen.getByTestId('TabsViewport'), 'contentSizeChange', 600, 52)
    fireEvent(screen.getByTestId('FirstTab'), 'layout', layout(100))
    fireEvent.scroll(screen.getByTestId('TabsViewport'), {
      nativeEvent: { contentOffset: { x: 300, y: 0 } },
    })
    mockScrollTo.mockClear()

    screen.rerender(
      <Tabs
        {...props}
        items={[...items, { key: 'last', label: 'Последняя' }]}
      />
    )
    fireEvent(screen.getByTestId('TabsViewport'), 'contentSizeChange', 700, 52)

    expect(mockScrollTo).not.toHaveBeenCalled()
  })

  beforeEach(() => mockScrollTo.mockClear())

  afterAll(() => mockScrollTo.mockRestore())

  test('передаёт первое нажатие вкладке при открытой клавиатуре', () => {
    const screen = render(
      <Tabs activeIndex={0} items={items} onChange={jest.fn()} />
    )

    expect(screen.getByTestId('TabsViewport')).toHaveProp(
      'keyboardShouldPersistTaps',
      'handled'
    )
  })

  test.each([
    { name: 'доступных', disabled: false },
    { name: 'заблокированных', disabled: true },
  ])('свайп и стрелки при $name вкладках', async ({ disabled }) => {
    const onChange = jest.fn()
    const screen = render(
      <Tabs
        scrollable
        showNavButtons
        activeIndex={0}
        disabled={disabled}
        items={items}
        onChange={onChange}
      />
    )
    const viewport = screen.getByTestId('TabsViewport')
    fireEvent(screen.getByTestId('TabsTrack'), 'layout', layout(200))
    fireEvent(viewport, 'layout', layout(200))
    fireEvent(viewport, 'contentSizeChange', 600, 52)

    expect(viewport).toHaveProp('scrollEnabled', true)
    expect(
      screen.getByRole('button', { name: 'Предыдущие вкладки' })
    ).toBeDisabled()

    const user = userEvent.setup()
    await user.press(screen.getByRole('button', { name: 'Следующие вкладки' }))

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 160, animated: true })

    fireEvent.scroll(viewport, {
      nativeEvent: { contentOffset: { x: 400, y: 0 } },
    })

    expect(
      screen.getByRole('button', { name: 'Следующие вкладки' })
    ).toBeDisabled()
    expect(
      screen.getByRole('button', { name: 'Предыдущие вкладки' })
    ).toBeEnabled()

    await user.press(screen.getByRole('button', { name: 'Предыдущие вкладки' }))

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 240, animated: true })
    expect(onChange).not.toHaveBeenCalled()
  })

  test('прокручивает выбранную вкладку в видимую область после обновления activeIndex', async () => {
    const onChange = jest.fn()
    const props = { scrollable: true, activeIndex: 0, items, onChange }
    const screen = render(<Tabs {...props} />)
    fireEvent(screen.getByTestId('TabsTrack'), 'layout', layout(200))
    fireEvent(screen.getByTestId('TabsViewport'), 'layout', layout(200))
    fireEvent(screen.getByTestId('TabsViewport'), 'contentSizeChange', 600, 52)
    fireEvent(screen.getByTestId('FirstTab'), 'layout', layout(100))
    fireEvent(screen.getByTestId('ThirdTab'), 'layout', layout(180, 400))
    mockScrollTo.mockClear()

    await userEvent.setup().press(screen.getByRole('tab', { name: 'Третья' }))

    expect(onChange).toHaveBeenCalledWith(2)
    expect(mockScrollTo).not.toHaveBeenCalled()

    screen.rerender(<Tabs {...props} activeIndex={2} />)

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 380, animated: true })
  })

  test('меняет цель автопрокрутки, если новая вкладка видна только во время движения', () => {
    const props = { scrollable: true, items, onChange: jest.fn() }
    const screen = render(<Tabs {...props} activeIndex={0} />)
    const viewport = screen.getByTestId('TabsViewport')
    fireEvent(viewport, 'layout', layout(200))
    fireEvent(viewport, 'contentSizeChange', 600, 52)
    fireEvent(screen.getByTestId('SecondTab'), 'layout', layout(100, 100))
    fireEvent(screen.getByTestId('ThirdTab'), 'layout', layout(180, 400))

    screen.rerender(<Tabs {...props} activeIndex={2} />)

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 380, animated: true })

    fireEvent.scroll(viewport, {
      nativeEvent: { contentOffset: { x: 60, y: 0 } },
    })
    screen.rerender(<Tabs {...props} activeIndex={1} />)

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 100, animated: true })
  })

  test('после ручного свайпа рассчитывает прокрутку от фактической позиции', () => {
    const props = { scrollable: true, items, onChange: jest.fn() }
    const screen = render(<Tabs {...props} activeIndex={0} />)
    const viewport = screen.getByTestId('TabsViewport')
    fireEvent(viewport, 'layout', layout(200))
    fireEvent(viewport, 'contentSizeChange', 600, 52)
    fireEvent(screen.getByTestId('SecondTab'), 'layout', layout(100, 350))
    fireEvent(screen.getByTestId('ThirdTab'), 'layout', layout(100, 450))
    screen.rerender(<Tabs {...props} activeIndex={2} />)

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 350, animated: true })

    fireEvent(viewport, 'scrollBeginDrag')
    fireEvent.scroll(viewport, {
      nativeEvent: { contentOffset: { x: 0, y: 0 } },
    })
    screen.rerender(<Tabs {...props} activeIndex={1} />)

    expect(mockScrollTo).toHaveBeenLastCalledWith({ x: 250, animated: true })
  })

  test('показывает выбранную вкладку, когда её позиция обновляется раньше ширины ленты', () => {
    const screen = render(
      <Tabs scrollable activeIndex={1} items={items} onChange={jest.fn()} />
    )
    const viewport = screen.getByTestId('TabsViewport')
    const tab = screen.getByTestId('SecondTab')
    fireEvent(viewport, 'layout', layout(200))
    fireEvent(viewport, 'contentSizeChange', 240, 52)
    fireEvent(tab, 'layout', layout(100, 100))

    fireEvent(tab, 'layout', layout(100, 260))
    fireEvent(viewport, 'contentSizeChange', 420, 52)

    expect(mockScrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ x: 160 })
    )
  })

  test('сохраняет ручную прокрутку и не возвращает ленту к выбранной вкладке', () => {
    const screen = render(
      <Tabs scrollable activeIndex={0} items={items} onChange={jest.fn()} />
    )
    fireEvent(screen.getByTestId('TabsTrack'), 'layout', layout(200))
    fireEvent(screen.getByTestId('TabsViewport'), 'layout', layout(200))
    fireEvent(screen.getByTestId('TabsViewport'), 'contentSizeChange', 600, 52)
    fireEvent(screen.getByTestId('FirstTab'), 'layout', layout(100))
    mockScrollTo.mockClear()
    fireEvent.scroll(screen.getByTestId('TabsViewport'), {
      nativeEvent: { contentOffset: { x: 300, y: 0 } },
    })

    expect(mockScrollTo).not.toHaveBeenCalled()
    expect(
      screen.getByRole('tab', { name: 'Первая', selected: true })
    ).toBeOnTheScreen()
    expect(
      screen.queryByRole('button', { name: 'Следующие вкладки' })
    ).toBeNull()
  })

  test('скрывает навигационные кнопки, когда содержимое помещается', () => {
    const screen = render(
      <Tabs
        scrollable
        showNavButtons
        activeIndex={0}
        items={items}
        onChange={jest.fn()}
      />
    )
    fireEvent(screen.getByTestId('TabsTrack'), 'layout', layout(600))
    fireEvent(screen.getByTestId('TabsViewport'), 'layout', layout(600))
    fireEvent(screen.getByTestId('TabsViewport'), 'contentSizeChange', 600, 52)

    expect(
      screen.queryByRole('button', { name: 'Следующие вкладки' })
    ).toBeNull()
    expect(
      screen.queryByRole('button', { name: 'Предыдущие вкладки' })
    ).toBeNull()
  })
})
