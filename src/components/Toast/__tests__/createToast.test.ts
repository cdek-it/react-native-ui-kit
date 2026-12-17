import { createToast } from '../ToastProvider'

describe('createToast', () => {
  test('вытесняет самые старые записи только из переполненной позиции', () => {
    const toast = createToast()
    const onDismiss = jest.fn()
    const bottom = toast.show({ title: 'Снизу', position: 'bottom', onDismiss })
    const ids = Array.from({ length: 100 }, (_, i) =>
      toast.show({ title: String(i), onDismiss })
    )

    expect(onDismiss).toHaveBeenCalledTimes(95)
    expect(onDismiss).toHaveBeenCalledWith('overflow')
    expect(ids.filter((id) => id !== null && toast.dismiss(id))).toHaveLength(5)
    expect(bottom && toast.dismiss(bottom)).toBeTrue()
  })

  test('защищает отмену действия и принимает дубликат до проверки лимита', () => {
    const toast = createToast({ maxStored: 2 })
    const undo = toast.show({
      title: 'Отменить',
      priority: 'high',
      dedupeKey: 'undo',
    })
    const onDismiss = jest.fn()
    toast.show({ title: 'Подсказка', onDismiss })
    toast.show({ title: 'Второй заказ', priority: 'high' })

    expect(onDismiss).toHaveBeenCalledWith('overflow')
    expect(
      toast.show({ title: 'Повтор', position: 'bottom', dedupeKey: 'undo' })
    ).toBe(undo)
    expect(toast.show({ title: 'Обычное' })).toBeNull()

    toast.show({ title: 'Третий заказ', priority: 'high' })

    expect(undo && toast.dismiss(undo)).toBeFalse()
  })

  test('освобождает ключ до onDismiss и не закрывает новый Toast старым ID', () => {
    const toast = createToast({ maxStored: 1 })
    const options = { title: 'Не в сети', dedupeKey: 'offline' }
    const onDismiss = jest.fn(() => toast.show(options))
    const first = toast.show({ ...options, onDismiss })

    expect(first && toast.dismiss(first)).toBeTrue()
    expect(first && toast.dismiss(first)).toBeFalse()
    expect(onDismiss).toHaveBeenCalledOnce()
    expect(onDismiss).toHaveBeenCalledWith('programmatic')
    expect(toast.show(options)).toBe(onDismiss.mock.results[0].value)
  })

  test('отклоняет неверные лимиты и длительность до изменения стопки', () => {
    expect(() => createToast({ maxStored: 0 })).toThrow(RangeError)
    expect(() => createToast({ maxStored: 1.5 })).toThrow(RangeError)
    expect(() =>
      createToast().show({ title: 'Текст', duration: Infinity })
    ).toThrow(RangeError)
  })
})
