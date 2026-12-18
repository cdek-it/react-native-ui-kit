import { act, render, screen } from '@testing-library/react-native'
import { useReducedMotion } from 'react-native-reanimated'

import { Timer } from '../internal/Timer'
import { TimerTestId } from '../testIds'

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  ...jest.requireActual('react-native-reanimated'),
  useReducedMotion: jest.fn(() => false),
}))

describe('Timer', () => {
  beforeEach(() => jest.useFakeTimers())

  afterEach(() => jest.useRealTimers())

  test('полоса опустошается к окончанию отсчёта и заполняется при перезапуске', () => {
    const { rerender } = render(<Timer countFrom={2} />)
    const fill = screen.getByTestId(TimerTestId.CurrentValue, {
      includeHiddenElements: true,
    })

    expect(fill).toHaveAnimatedStyle({ transform: [{ scaleX: 1 }] })

    act(() => jest.advanceTimersByTime(2100))

    expect(fill).toHaveAnimatedStyle({ transform: [{ scaleX: 0 }] })

    rerender(<Timer countFrom={3} />)

    expect(fill).toHaveAnimatedStyle({ transform: [{ scaleX: 1 }] })
  })

  test('при уменьшении движения полоса убывает по секундам до завершения отсчёта', () => {
    jest.mocked(useReducedMotion).mockReturnValueOnce(true)
    const onFinish = jest.fn()
    render(<Timer countFrom={2} onFinish={onFinish} />)
    const fill = screen.getByTestId(TimerTestId.CurrentValue, {
      includeHiddenElements: true,
    })

    act(() => jest.advanceTimersByTime(500))

    expect(fill).toHaveAnimatedStyle({ transform: [{ scaleX: 1 }] })

    act(() => jest.advanceTimersByTime(1000))

    expect(fill).toHaveAnimatedStyle({ transform: [{ scaleX: 0.5 }] })
    expect(onFinish).not.toHaveBeenCalled()

    act(() => jest.advanceTimersByTime(600))

    expect(fill).toHaveAnimatedStyle({ transform: [{ scaleX: 0 }] })
    expect(onFinish).toHaveBeenCalledOnce()
  })

  test('перезапускает отсчёт при изменении длительности и отменяет старое завершение', () => {
    const onFinish = jest.fn()
    const { rerender } = render(<Timer countFrom={2} onFinish={onFinish} />)
    act(() => jest.advanceTimersByTime(1500))
    rerender(<Timer countFrom={3} onFinish={onFinish} />)
    act(() => jest.advanceTimersByTime(2999))

    expect(onFinish).not.toHaveBeenCalled()

    act(() => jest.advanceTimersByTime(1))

    expect(onFinish).toHaveBeenCalledOnce()
  })

  test('перезапускает отсчёт, когда новая длительность совпадает с оставшимися секундами', () => {
    const onFinish = jest.fn()
    const { rerender } = render(<Timer countFrom={3} onFinish={onFinish} />)
    act(() => jest.advanceTimersByTime(1500))
    rerender(<Timer countFrom={2} onFinish={onFinish} />)
    act(() => jest.advanceTimersByTime(1999))

    expect(onFinish).not.toHaveBeenCalled()

    act(() => jest.advanceTimersByTime(1))

    expect(onFinish).toHaveBeenCalledExactlyOnceWith()
  })

  test('не сдвигает завершение при смене callback и вызывает актуальный обработчик', () => {
    const first = jest.fn()
    const latest = jest.fn()
    const { rerender } = render(<Timer countFrom={2} onFinish={first} />)
    act(() => jest.advanceTimersByTime(500))
    rerender(<Timer countFrom={2} onFinish={latest} />)
    act(() => jest.advanceTimersByTime(1500))

    expect(first).not.toHaveBeenCalled()
    expect(latest).toHaveBeenCalledExactlyOnceWith()
  })

  test('не повторяет завершение при смене callback после окончания отсчёта', () => {
    const first = jest.fn()
    const latest = jest.fn()
    const { rerender } = render(<Timer countFrom={1} onFinish={first} />)
    act(() => jest.advanceTimersByTime(1000))

    expect(first).toHaveBeenCalledOnce()

    rerender(<Timer countFrom={1} onFinish={latest} />)
    act(() => jest.advanceTimersByTime(5000))

    expect(first).toHaveBeenCalledOnce()
    expect(latest).not.toHaveBeenCalled()
  })

  test('отменяет завершение при размонтировании', () => {
    const onFinish = jest.fn()
    const { unmount } = render(<Timer countFrom={3} onFinish={onFinish} />)
    act(() => jest.advanceTimersByTime(500))
    unmount()
    act(() => jest.advanceTimersByTime(5000))

    expect(onFinish).not.toHaveBeenCalled()
  })
})
