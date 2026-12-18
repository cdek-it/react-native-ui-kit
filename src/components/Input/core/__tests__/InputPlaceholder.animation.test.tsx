import {
  act,
  cleanupAsync,
  fireEvent,
  render,
  screen,
} from '@testing-library/react-native'
import { AccessibilityInfo, View } from 'react-native'
import { getAnimatedStyle } from 'react-native-reanimated'

import { InputText } from '../..'

const placeholder = 'Укажите город, улицу и номер дома'
const props = { testID: 'Address', placeholder }
const pauseMs = 1500
const offscreenCheckMs = 3000
const visibleBounds = { top: 10, left: 10, right: 190, bottom: 50 }
const getBounds = jest.fn(() => visibleBounds)
const track = () =>
  screen.getByTestId('AddressPlaceholderTrack', { includeHiddenElements: true })
const queryTrack = () =>
  screen.queryByTestId('AddressPlaceholderTrack', {
    includeHiddenElements: true,
  })

const layout = (width: number, textWidth: number) => {
  const viewport = screen.getByTestId('AddressPlaceholderViewport', {
    includeHiddenElements: true,
  })
  fireEvent(viewport, 'layout', {
    nativeEvent: { layout: { width, height: 40 } },
  })
  fireEvent(track(), 'layout', {
    nativeEvent: { layout: { width: textWidth, height: 40 } },
  })
}

const advance = (ms: number) =>
  act(() => {
    jest.advanceTimersByTime(ms)
  })
const advanceIntoScroll = () => advance(pauseMs + 500)

const origin = { transform: [{ translateX: 0 }] }

describe('InputText', () => {
  // Worklets регистрирует обработчики кадров асинхронно до перехода на таймеры Jest.
  beforeAll(async () => {
    // В нативном View есть метод измерения, в моке React Native его нет.
    Object.defineProperty(View.prototype, 'getBoundingClientRect', {
      value: getBounds,
      configurable: true,
    })
    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => resolve())
    })
  })

  beforeEach(() => {
    jest.clearAllMocks()
    getBounds.mockReturnValue(visibleBounds)
    jest.useFakeTimers()
  })

  afterEach(async () => {
    await cleanupAsync()
    jest.runOnlyPendingTimers()
    jest.restoreAllMocks()
    jest.useRealTimers()
  })

  afterAll(() => {
    Reflect.deleteProperty(View.prototype, 'getBoundingClientRect')
  })

  test('прокручивает подсказку только при переполнении', () => {
    render(<InputText {...props} />)
    layout(240, 240)
    advanceIntoScroll()

    expect(track()).toHaveAnimatedStyle(origin)

    layout(200, 240)
    advance(pauseMs)

    expect(track()).toHaveAnimatedStyle(origin)

    advance(2000)

    expect(track()).toHaveAnimatedStyle({ transform: [{ translateX: -40 }] })

    layout(180, 240)
    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)

    layout(260, 240)

    expect(track()).toHaveAnimatedStyle(origin)
  })

  test('гасит текст в конце строки и плавно показывает начало без обратной прокрутки', () => {
    const scrollMs = 2000 // 48 точек при скорости 24 точки в секунду
    const fadeMs = 350
    const halfFadeMs = fadeMs / 2

    render(<InputText {...props} />)
    layout(192, 240)
    advance(pauseMs + scrollMs + pauseMs + halfFadeMs)

    expect(track()).toHaveAnimatedStyle({ transform: [{ translateX: -48 }] })
    expect(getAnimatedStyle(track()).opacity).toBeCloseTo(0.5, 1)

    advance(halfFadeMs)

    expect(getAnimatedStyle(track()).opacity).toBeLessThan(0.01)

    advance(halfFadeMs)

    expect(track()).toHaveAnimatedStyle(origin)
    expect(getAnimatedStyle(track()).opacity).toBeCloseTo(0.5, 1)

    advance(fadeMs)

    expect(track()).toHaveAnimatedStyle({ ...origin, opacity: 1 })

    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)
  })

  test('останавливает прокрутку за экраном и начинает сначала при возвращении', () => {
    render(<InputText {...props} />)
    layout(120, 400)
    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)

    getBounds.mockReturnValue({ ...visibleBounds, top: -60, bottom: -20 })
    advance(pauseMs)

    expect(track()).toHaveAnimatedStyle(origin)

    advance(offscreenCheckMs)

    expect(track()).toHaveAnimatedStyle(origin)

    getBounds.mockReturnValue(visibleBounds)
    advance(offscreenCheckMs)

    expect(track()).not.toHaveAnimatedStyle(origin)
  })

  test('после пропуска кадров продолжает движение без скачка', () => {
    const requestFrame = global.requestAnimationFrame
    let skippedMs = 0
    jest
      .spyOn(global, 'requestAnimationFrame')
      .mockImplementation((callback) =>
        requestFrame((time) => callback(time + skippedMs))
      )
    const position = () => {
      const transform = getAnimatedStyle(track()).transform as Array<{
        translateX: number
      }>

      return transform[0].translateX
    }

    render(<InputText {...props} />)
    layout(180, 240)
    advanceIntoScroll()
    const before = position()

    expect(before).toBeLessThan(0)

    skippedMs = 200
    act(() => {
      jest.advanceTimersToNextTimer()
    })
    const step = before - position()

    expect(step).toBeGreaterThan(0)
    expect(step).toBeLessThanOrEqual(1)
  })

  test('реже проверяет видимость за экраном и прекращает измерения при размонтировании', () => {
    const observationMs = 2 * offscreenCheckMs
    const { unmount } = render(<InputText {...props} />)
    layout(120, 400)
    advance(observationMs)
    const visibleChecks = getBounds.mock.calls.length

    getBounds
      .mockClear()
      .mockReturnValue({ ...visibleBounds, top: -60, bottom: -20 })
    advance(observationMs)

    expect(getBounds.mock.calls.length).toBeLessThan(visibleChecks)

    unmount()
    getBounds.mockClear()
    advance(observationMs)

    expect(getBounds).not.toHaveBeenCalled()
  })

  test('останавливает прокрутку при вводе и запускает заново после очистки', () => {
    const { rerender } = render(<InputText {...props} value='' />)
    layout(180, 240)
    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)

    rerender(<InputText {...props} value='Дом' />)
    getBounds.mockClear()
    advance(offscreenCheckMs)

    expect(queryTrack()).toBeNull()
    expect(getBounds).not.toHaveBeenCalled()
    expect(screen.getByLabelText(placeholder)).toHaveDisplayValue('Дом')

    rerender(<InputText {...props} value='' />)
    layout(180, 240)
    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)
  })

  test('прокручивает подсказку под плавающей подписью только в фокусе', () => {
    render(<InputText {...props} floatLabel='Адрес' />)
    const input = screen.getByLabelText('Адрес')

    expect(queryTrack()).toBeNull()

    fireEvent(input, 'focus', { nativeEvent: {} })
    layout(180, 240)
    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)

    fireEvent(input, 'blur', { nativeEvent: {} })

    expect(queryTrack()).toBeNull()
  })

  test('останавливает и возвращает прокрутку при смене системной настройки движения', () => {
    const settings: {
      addEventListener: (
        event: 'reduceMotionChanged',
        handler: (enabled: boolean) => void
      ) => { remove: () => void }
    } = AccessibilityInfo
    let changeMotion: (enabled: boolean) => void
    jest
      .spyOn(settings, 'addEventListener')
      .mockImplementationOnce((_, handler) => {
        changeMotion = handler

        return { remove: jest.fn() }
      })

    render(<InputText {...props} />)
    layout(180, 240)
    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)

    act(() => changeMotion(true))

    expect(queryTrack()).toBeNull()
    expect(
      screen.getByTestId('AddressPlaceholder', { includeHiddenElements: true })
        .props.numberOfLines
    ).toBe(1)

    act(() => changeMotion(false))
    layout(180, 240)

    expect(track()).toHaveAnimatedStyle(origin)

    advanceIntoScroll()

    expect(track()).not.toHaveAnimatedStyle(origin)
  })

  test('оставляет переносы подсказки в многострочном поле', () => {
    render(<InputText {...props} multiline />)

    expect(
      screen.getByTestId('AddressPlaceholder', { includeHiddenElements: true })
        .props.numberOfLines
    ).toBeUndefined()
  })

  test('не запрашивает настройку движения для полей без анимации', () => {
    render(
      <>
        <InputText label='Адрес' />
        <InputText multiline {...props} />
      </>
    )

    expect(AccessibilityInfo.isReduceMotionEnabled).not.toHaveBeenCalled()
  })
})
