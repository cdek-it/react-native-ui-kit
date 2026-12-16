import {
  fireEvent,
  render,
  renderAsync,
  userEvent,
  waitFor,
} from '@testing-library/react-native'
import { AccessibilityInfo, type useWindowDimensions } from 'react-native'
import { getAnimatedStyle } from 'react-native-reanimated'

import { InputText } from '../..'

const ReactNative = jest.requireActual<{
  useWindowDimensions: typeof useWindowDimensions
}>('react-native')

const mockFontScale = (fontScale: number) =>
  jest
    .spyOn(ReactNative, 'useWindowDimensions')
    .mockReturnValue({ width: 390, height: 844, scale: 3, fontScale })

describe('Input: floating label', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('сразу поднимает подпись заполненного поля и возвращает её на ту же высоту после очистки и повторного ввода', async () => {
    const props = { floatLabel: 'Город', testID: 'CityInput' }
    const { getByTestId, rerender } = render(
      <InputText {...props} value='Казань' />
    )
    const label = getByTestId('CityInputFloatingLabel', {
      includeHiddenElements: true,
    })
    const raisedPosition = getAnimatedStyle(label).transform

    rerender(<InputText {...props} value='' />)
    await waitFor(() =>
      expect(label).not.toHaveAnimatedStyle({ transform: raisedPosition })
    )

    rerender(<InputText {...props} value='Самара' />)

    expect(label).toHaveAnimatedStyle({ transform: raisedPosition })
  })

  test('при крупном шрифте сохраняет подпись наверху после ввода и потери фокуса', async () => {
    mockFontScale(2)
    const label = 'Телефон для уведомлений'
    const { getByLabelText, getByTestId } = render(
      <InputText defaultValue='123' floatLabel={label} testID='Phone' />
    )
    const input = getByLabelText(label)
    const container = getByTestId('PhoneFloatingLabel', {
      includeHiddenElements: true,
    })
    const raisedPosition = getAnimatedStyle(container).transform

    fireEvent.changeText(input, '')
    await waitFor(() =>
      expect(container).not.toHaveAnimatedStyle({ transform: raisedPosition })
    )

    fireEvent(input, 'focus', { nativeEvent: {} })
    await waitFor(() =>
      expect(container).toHaveAnimatedStyle({ transform: raisedPosition })
    )

    fireEvent.changeText(input, '1234')
    fireEvent(input, 'blur', { nativeEvent: {} })

    expect(input).toHaveDisplayValue('1234')
    expect(container).toHaveAnimatedStyle({ transform: raisedPosition })
  })

  test('сохраняет ввод при изменении масштаба обычной подписи без перезапуска', async () => {
    mockFontScale(1)
    const user = userEvent.setup()
    const onChangeText = jest.fn()
    const props = { label: 'Email', maxFontSizeMultiplier: 2, onChangeText }
    const { getByLabelText, getByText, rerender } = render(
      <InputText {...props} />
    )
    const input = getByLabelText('Email')

    await user.type(input, 'test@example.com')

    for (const fontScale of [2, 1]) {
      mockFontScale(fontScale)
      rerender(<InputText {...props} />)

      expect(getByLabelText('Email')).toBe(input)
      expect(input).toHaveDisplayValue('test@example.com')
      expect(
        getByText('Email', { includeHiddenElements: true })
      ).toBeOnTheScreen()
    }

    expect(onChangeText).toHaveBeenLastCalledWith('test@example.com')
  })

  test('сохраняет поле и подпись при фокусе, вводе и очистке', async () => {
    mockFontScale(1)
    const user = userEvent.setup()
    const onFocus = jest.fn()
    const onBlur = jest.fn()
    const { getByLabelText, getByRole, getByText } = render(
      <InputText floatLabel='Email' onBlur={onBlur} onFocus={onFocus} />
    )
    const input = getByLabelText('Email')
    const label = getByText('Email', { includeHiddenElements: true })
    await user.type(input, 'test@example.com')

    expect(input).toHaveDisplayValue('test@example.com')
    expect(getByLabelText('Email')).toBe(input)

    await user.press(getByRole('button', { name: 'Очистить поле' }))
    fireEvent(input, 'blur', { nativeEvent: {} })

    expect(input).toHaveDisplayValue('')
    expect(label).toBeOnTheScreen()
    expect(getByLabelText('Email')).toBe(input)
    expect(onFocus).toHaveBeenCalledWith(
      expect.objectContaining({ nativeEvent: expect.any(Object) })
    )
    expect(onBlur).toHaveBeenCalledWith({ nativeEvent: {} })
  })

  test('при уменьшении движения сразу поднимает подпись и показывает подсказку', async () => {
    jest
      .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
      .mockResolvedValueOnce(true)
    const { getByLabelText, getByTestId } = await renderAsync(
      <InputText
        floatLabel='Город'
        placeholder='Например, Казань'
        testID='City'
      />
    )
    const input = getByLabelText('Город')
    fireEvent(input, 'layout', { nativeEvent: { layout: { height: 56 } } })
    fireEvent(input, 'focus', { nativeEvent: {} })

    expect(
      getByTestId('CityFloatingLabel', { includeHiddenElements: true })
    ).toHaveAnimatedStyle({ transitionDuration: 0 })
    expect(
      getByTestId('CityPlaceholderContainer', { includeHiddenElements: true })
    ).toHaveAnimatedStyle({ opacity: 1, transitionDelay: 0 })
  })

  test.each([
    { name: 'обычном шрифте', fontScale: 1 },
    { name: 'шрифте 200%', fontScale: 2 },
  ])(
    'сокращает подпись до одной строки с многоточием и сохраняет полное доступное имя при $name',
    ({ fontScale }) => {
      mockFontScale(fontScale)
      const label = 'Длинная подпись поля, для которой требуется больше места'
      const { getByText, getByLabelText } = render(
        <InputText floatLabel={label} />
      )

      const floatingLabel = getByText(label, { includeHiddenElements: true })

      expect(floatingLabel).toHaveProp('numberOfLines', 1)
      expect(floatingLabel).toHaveProp('ellipsizeMode', 'tail')
      expect(getByLabelText(label)).toHaveDisplayValue('')
    }
  )
})
