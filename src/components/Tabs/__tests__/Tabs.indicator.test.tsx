import {
  act,
  cleanupAsync,
  fireEvent,
  render,
} from '@testing-library/react-native'
import { getAnimatedStyle } from 'react-native-reanimated'

import { Tabs, type TabsProps } from '..'

const items = [
  { key: 'first', label: 'Первая', testID: 'FirstTab' },
  { key: 'second', label: 'Вторая', testID: 'SecondTab' },
]

const advanceAnimation = async () => {
  await act(async () => {
    jest.advanceTimersByTime(500)
  })
}

describe('Tabs — индикатор', () => {
  beforeEach(() => jest.useFakeTimers())

  afterEach(async () => {
    await cleanupAsync()
    await act(async () => {
      jest.runOnlyPendingTimers()
    })
    jest.useRealTimers()
  })

  test.each([
    {
      name: 'по содержимому',
      layout: 'content' as const,
      firstWidth: 100,
      secondWidth: 150,
    },
    {
      name: 'равной ширины',
      layout: 'equal' as const,
      firstWidth: 180,
      secondWidth: 180,
    },
  ])(
    'перемещается к выбранной вкладке в режиме $name',
    async ({ layout, firstWidth, secondWidth }) => {
      const props: TabsProps = {
        activeIndex: 0,
        layout,
        items,
        onChange: jest.fn(),
      }
      const screen = render(<Tabs {...props} />)
      fireEvent(screen.getByTestId('FirstTab'), 'layout', {
        nativeEvent: { layout: { x: 0, y: 0, width: firstWidth, height: 52 } },
      })
      fireEvent(screen.getByTestId('SecondTab'), 'layout', {
        nativeEvent: {
          layout: { x: firstWidth, y: 0, width: secondWidth, height: 52 },
        },
      })
      await advanceAnimation()

      expect(screen.getByTestId('TabsIndicator')).toHaveAnimatedStyle({
        left: 0,
        width: firstWidth,
      })

      screen.rerender(<Tabs {...props} activeIndex={1} />)
      await advanceAnimation()

      expect(screen.getByTestId('TabsIndicator')).toHaveAnimatedStyle({
        left: firstWidth,
        width: secondWidth,
      })
    }
  )

  test('обновляет геометрию выбранной вкладки после изменения ширины и порядка items', async () => {
    const props = { activeIndex: 0, items, onChange: jest.fn() }
    const screen = render(<Tabs {...props} />)
    fireEvent(screen.getByTestId('FirstTab'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 120, height: 52 } },
    })
    await advanceAnimation()

    fireEvent(screen.getByTestId('FirstTab'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 180, height: 52 } },
    })
    await advanceAnimation()

    expect(screen.getByTestId('TabsIndicator')).toHaveAnimatedStyle({
      left: 0,
      width: 180,
    })

    screen.rerender(<Tabs {...props} items={[...items].reverse()} />)
    fireEvent(screen.getByTestId('SecondTab'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 200, height: 52 } },
    })
    await advanceAnimation()

    expect(screen.getByTestId('TabsIndicator')).toHaveAnimatedStyle({
      left: 0,
      width: 200,
    })
  })

  test('скрывает индикатор после удаления последней вкладки', async () => {
    const props = {
      activeIndex: 0,
      items: items.slice(0, 1),
      onChange: jest.fn(),
    }
    const screen = render(<Tabs {...props} />)
    fireEvent(screen.getByTestId('FirstTab'), 'layout', {
      nativeEvent: { layout: { x: 0, y: 0, width: 320, height: 52 } },
    })
    await advanceAnimation()

    expect(screen.getByTestId('TabsIndicator')).toHaveAnimatedStyle({
      left: 0,
      width: 320,
    })

    screen.rerender(<Tabs {...props} items={[]} />)
    await advanceAnimation()

    const indicator = screen.queryByTestId('TabsIndicator')
    const indicatorWidth = indicator ? getAnimatedStyle(indicator).width : 0

    expect(screen.queryAllByRole('tab')).toHaveLength(0)
    expect(indicatorWidth).toBe(0)

    screen.rerender(<Tabs {...props} />)
    await advanceAnimation()

    expect(screen.getByTestId('TabsIndicator')).toHaveAnimatedStyle({
      width: 0,
    })
  })
})
