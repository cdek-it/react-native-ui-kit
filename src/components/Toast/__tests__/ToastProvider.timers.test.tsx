import { act, render, screen, userEvent } from '@testing-library/react-native'
import { StrictMode } from 'react'
import { AccessibilityInfo, AppState, Pressable, Text } from 'react-native'

import { createToast, ToastProvider, useToast } from '../ToastProvider'

jest.mock('react-native-reanimated', () => ({
  ...jest.requireActual('react-native-reanimated'),
  useReducedMotion: () => true,
}))

const advance = (ms: number) =>
  act(() => {
    jest.advanceTimersByTime(ms)
  })

describe('ToastProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.restoreAllMocks()
    jest.useRealTimers()
  })

  test('сразу освобождает ключи при отключении контроллера и сохраняет следующий показ', () => {
    const toast = createToast()
    const first = toast.show({ title: 'Старый', dedupeKey: 'network' })
    const { unmount } = render(
      <ToastProvider controller={toast}>{null}</ToastProvider>
    )
    unmount()
    const next = toast.show({ title: 'Новый', dedupeKey: 'network' })

    expect(next).not.toBe(first)

    render(<ToastProvider controller={toast}>{null}</ToastProvider>)

    expect(screen.getByText('Новый')).toBeOnTheScreen()
    expect(screen.queryByText('Старый')).toBeNull()
  })

  test('сохраняет показ до подключения в Strict Mode и закрывает один раз', () => {
    const toast = createToast()
    const onDismiss = jest.fn()
    toast.show({ title: 'До подключения', onDismiss })
    render(
      <StrictMode>
        <ToastProvider controller={toast}>{null}</ToastProvider>
      </StrictMode>
    )

    expect(screen.getByText('До подключения')).toBeOnTheScreen()

    advance(5000)

    expect(onDismiss).toHaveBeenCalledOnce()
  })

  test('сохраняет показы до подключения и отсчитывает только время передней карточки', () => {
    const toast = createToast()
    const onDismiss = jest.fn()
    toast.show({ title: 'A', showTimer: true, onDismiss })
    advance(6000)
    render(<ToastProvider controller={toast}>{null}</ToastProvider>)
    advance(1234)
    act(() => {
      toast.show({ title: 'B' })
    })
    advance(1000)
    act(() => {
      toast.show({ title: 'C' })
    })

    expect(screen.queryByText('A', { includeHiddenElements: true })).toBeNull()

    advance(5000)

    expect(screen.getByText('B')).toBeOnTheScreen()

    advance(4000)

    expect(screen.getByText('A')).toBeOnTheScreen()
    expect(
      screen.getByText('4', { includeHiddenElements: true })
    ).toBeOnTheScreen()

    advance(3765)

    expect(onDismiss).not.toHaveBeenCalled()

    advance(1)

    expect(onDismiss).toHaveBeenCalledWith('timeout')
    expect(screen.queryByText('A')).toBeNull()
  })

  test('продолжает отсчёт после показа и закрытия за один рендер', () => {
    const toast = createToast()
    toast.show({ title: 'Первый' })
    render(<ToastProvider controller={toast}>{null}</ToastProvider>)
    advance(3000)
    act(() => {
      const id = toast.show({ title: 'Второй' })

      if (id) toast.dismiss(id)
    })
    advance(2000)

    expect(screen.queryByText('Первый')).toBeNull()
  })

  test('не озвучивает повторно вернувшуюся карточку и сохраняет доступное имя кнопки', async () => {
    const announce = jest
      .spyOn(AccessibilityInfo, 'announceForAccessibility')
      .mockImplementation(() => undefined)
    const toast = createToast()
    const onDismiss = jest.fn()
    toast.show({ title: 'A', caption: 'Подпись', closable: false })
    render(<ToastProvider controller={toast}>{null}</ToastProvider>)
    act(() => {
      toast.show({
        title: 'B',
        accessibilityLabel: 'Готово',
        closeAccessibilityLabel: 'Скрыть',
        onDismiss,
      })
    })
    await userEvent
      .setup()
      .press(screen.getByRole('button', { name: 'Скрыть' }))

    expect(onDismiss).toHaveBeenCalledWith('close')
    expect(announce.mock.calls).toStrictEqual([['A, Подпись'], ['Готово']])
    expect(screen.queryByRole('button')).toBeNull()
  })

  test('пауза в фоне действует на обе позиции, после размонтирования нет таймаута', () => {
    const listener = jest.spyOn(AppState, 'addEventListener')
    const toast = createToast()
    const onDismiss = jest.fn()
    toast.show({ title: 'Сверху', duration: 1000, onDismiss })
    toast.show({ title: 'Снизу', position: 'bottom', onDismiss })
    const { unmount } = render(
      <ToastProvider controller={toast}>{null}</ToastProvider>
    )
    const change = listener.mock.calls
      .filter(([event]) => event === 'change')
      .map(([, callback]) => callback)

    expect(change.length).toBeGreaterThan(0)

    advance(400)
    act(() => change.forEach((handler) => handler('background')))
    advance(5000)

    expect(onDismiss).not.toHaveBeenCalled()

    act(() => change.forEach((handler) => handler('active')))
    advance(600)

    expect(onDismiss).toHaveBeenCalledOnce()

    unmount()
    advance(6000)

    expect(onDismiss).toHaveBeenCalledOnce()
  })

  test('закрытие скрытой карточки не сбрасывает время передней', () => {
    const toast = createToast()
    const id = toast.show({ title: 'Скрытый' })
    toast.show({ title: 'Верхний' })
    render(<ToastProvider controller={toast}>{null}</ToastProvider>)
    advance(4000)
    act(() => {
      if (id) toast.dismiss(id)
    })
    advance(1000)

    expect(screen.queryByText('Верхний')).toBeNull()
    expect(screen.queryByText('Скрытый')).toBeNull()
  })

  test('хук возвращает контроллер ближайшего провайдера', async () => {
    const outer = createToast()
    const inner = createToast()
    const Trigger = () => {
      const toast = useToast()

      return (
        <Pressable
          onPress={() => toast.show({ title: 'Локально', dedupeKey: 'key' })}
        >
          <Text>Показать</Text>
        </Pressable>
      )
    }
    render(
      <ToastProvider controller={outer}>
        <ToastProvider controller={inner}>
          <Trigger />
        </ToastProvider>
      </ToastProvider>
    )
    await userEvent.setup().press(screen.getByText('Показать'))

    expect(screen.getByText('Локально')).toBeOnTheScreen()

    act(() => {
      outer.show({ title: 'Глобально', dedupeKey: 'key' })
    })

    expect(screen.getByText('Глобально')).toBeOnTheScreen()
    expect(screen.getByText('Локально')).toBeOnTheScreen()
  })
})
