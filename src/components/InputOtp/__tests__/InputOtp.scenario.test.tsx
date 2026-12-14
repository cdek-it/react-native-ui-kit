import {
  act,
  fireEvent,
  render,
  userEvent,
  waitFor,
  within,
} from '@testing-library/react-native'
import { createRef } from 'react'
import type { TextInput } from 'react-native'

import { InputOtpTestId } from '../InputOtp'
import { InputOtpErrorRecoveryScenario } from '../stories/InputOtpErrorRecoveryScenario'

const hiddenElements = { includeHiddenElements: true }

describe('InputOtp: внешний сценарий повторного ввода после ошибки', () => {
  test('после ошибки фокусирует первую ячейку и заменяет код первой новой цифрой', async () => {
    const inputRef = createRef<TextInput>()
    let resolveValidation!: (isValid: boolean) => void
    const validateOtp = jest.fn(
      () =>
        new Promise<boolean>((resolve) => {
          resolveValidation = resolve
        })
    )
    const { getAllByTestId, getByTestId, getByText, queryByText } = render(
      <InputOtpErrorRecoveryScenario
        inputRef={inputRef}
        validateOtp={validateOtp}
      />
    )
    const input = getByTestId(InputOtpTestId.hiddenInput)

    if (!inputRef.current) {
      throw new Error('Input ref was not set')
    }

    const focus = jest.fn()

    Object.assign(inputRef.current, { focus })

    fireEvent(input, 'focus')
    fireEvent.changeText(input, '1234')

    expect(validateOtp).toHaveBeenCalledOnce()
    expect(validateOtp).toHaveBeenCalledWith('1234')

    await waitFor(() => {
      expect(input).toHaveProp('editable', false)
    })

    expect(getByText('Проверяем код')).toBeOnTheScreen()

    await act(async () => {
      resolveValidation(false)
    })

    await waitFor(() => {
      expect(focus).toHaveBeenCalledOnce()
    })

    expect(input).toHaveProp('editable', true)
    expect(queryByText('Проверяем код')).toBeNull()
    expect(getByText('Неверный код. Попробуйте ещё раз')).toBeOnTheScreen()
    expect(input).toHaveProp('value', '1234')
    expect(input).toHaveProp('selection', { start: 4, end: 4 })

    // RNTL не генерирует native focus event при вызове focus() через ref.
    // Отдельно эмулируем ответ платформы на программный фокус consumer-а.
    fireEvent(input, 'focus')

    await waitFor(() => {
      expect(input).toHaveProp('selection', { start: 0, end: 1 })
    })

    expect(
      within(
        getAllByTestId(InputOtpTestId.itemContainer, hiddenElements)[0]
      ).getByTestId(InputOtpTestId.cursor, hiddenElements)
    ).toBeOnTheScreen()

    fireEvent.changeText(input, '5234')

    await waitFor(() => {
      expect(input).toHaveProp('value', '5')
    })

    expect(input).toHaveProp('selection', { start: 1, end: 1 })
    expect(queryByText('Неверный код. Попробуйте ещё раз')).toBeNull()
  })

  test('после повторной отправки очищает поле и проверяет новый код', async () => {
    const user = userEvent.setup()
    const validateOtp = jest.fn().mockResolvedValue(true)
    const { getByLabelText, getByRole, getByText, findByText, queryByText } =
      render(
        <InputOtpErrorRecoveryScenario withResend validateOtp={validateOtp} />
      )
    const input = getByLabelText('Новый код из СМС')

    expect(input).toBeDisabled()
    expect(input).toHaveProp('value', '12')

    await user.press(getByRole('button', { name: 'Отправить код повторно' }))

    expect(input).toBeEnabled()
    expect(input).toHaveProp('value', '')
    expect(queryByText('Срок действия кода истёк')).toBeNull()
    expect(getByText(/Новый код отправлен/)).toBeOnTheScreen()

    fireEvent.changeText(input, '1234')

    await expect(findByText('Код принят')).resolves.toBeOnTheScreen()
    expect(validateOtp).toHaveBeenCalledExactlyOnceWith('1234')
    expect(queryByText(/Новый код отправлен/)).toBeNull()

    await user.press(getByRole('button', { name: 'Повторить пример' }))

    expect(input).toBeDisabled()
    expect(getByText('Срок действия кода истёк')).toBeOnTheScreen()
  })

  test('после истечения таймера снова блокирует ввод до отправки нового кода', async () => {
    jest.useFakeTimers()

    try {
      const { getByLabelText, getByRole, getByText } = render(
        <InputOtpErrorRecoveryScenario withResend validateOtp={jest.fn()} />
      )
      const input = getByLabelText('Новый код из СМС')

      await userEvent.press(
        getByRole('button', { name: 'Отправить код повторно' })
      )
      fireEvent.changeText(input, '12')
      act(() => jest.advanceTimersByTime(30000))

      expect(input).toBeDisabled()
      expect(getByText('Срок действия кода истёк')).toBeOnTheScreen()
      expect(
        getByRole('button', { name: 'Отправить код повторно' })
      ).toBeEnabled()
    } finally {
      jest.useRealTimers()
    }
  })

  test('после верного кода позволяет запустить пример заново', async () => {
    const user = userEvent.setup()
    const validateOtp = jest.fn().mockResolvedValue(true)
    const { findByText, getByLabelText, getByRole, queryByText } = render(
      <InputOtpErrorRecoveryScenario validateOtp={validateOtp} />
    )
    const input = getByLabelText('Код подтверждения')

    fireEvent.changeText(input, '12')

    expect(validateOtp).not.toHaveBeenCalled()

    fireEvent.changeText(input, '1234')

    await expect(findByText('Код принят')).resolves.toBeOnTheScreen()
    expect(input).toHaveProp('editable', false)

    await user.press(getByRole('button', { name: 'Повторить пример' }))

    expect(input).toHaveProp('value', '')
    expect(input).toHaveProp('editable', true)
    expect(queryByText('Код принят')).toBeNull()
  })
})
