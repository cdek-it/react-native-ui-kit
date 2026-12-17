import { fireEvent, render, userEvent } from '@testing-library/react-native'
import { StyleSheet } from 'react-native'

import { InputText, type InputTextProps } from '../..'

describe('InputText', () => {
  test('отображает реальное поле и передаёт публичные props', () => {
    const onChangeText = jest.fn()
    const props: InputTextProps = {
      placeholder: 'Адрес',
      accessibilityLabel: 'Адрес доставки',
      value: 'Москва',
      size: 'small',
      secureTextEntry: true,
      onChangeText,
    }
    const { getByLabelText, getByRole } = render(<InputText {...props} />)
    const input = getByLabelText('Адрес доставки')

    expect(input).toHaveDisplayValue('Москва')
    expect(input).toHaveProp('secureTextEntry', true)

    fireEvent.changeText(input, 'Казань')

    expect(onChangeText).toHaveBeenLastCalledWith('Казань')
    expect(input).toHaveDisplayValue('Москва')

    fireEvent.press(getByRole('button', { name: 'Очистить поле' }))

    expect(onChangeText).toHaveBeenLastCalledWith('')
  })

  test('передаёт readOnly без визуального disabled', () => {
    const { getByLabelText, queryByRole, queryByTestId } = render(
      <InputText readOnly placeholder='Адрес' value='Москва' />
    )

    expect(getByLabelText('Адрес')).toHaveProp('editable', false)
    expect(getByLabelText('Адрес')).toHaveProp('accessibilityState', {
      disabled: false,
    })
    expect(queryByRole('button')).not.toBeOnTheScreen()
    expect(queryByTestId('InputTextBaseDisabledIcon')).not.toBeOnTheScreen()
  })

  test.each(['small', 'base', 'large', 'xlarge'] as const)(
    'сохраняет минимальную высоту поля %s при вводе и очистке',
    async (size) => {
      const user = userEvent.setup()
      const { getByLabelText, getByRole } = render(
        <InputText label='Адрес' placeholder='Улица и дом' size={size} />
      )
      const input = getByLabelText('Адрес')
      const minHeight = () => StyleSheet.flatten(input.props.style).minHeight
      const initialHeight = minHeight()

      expect(initialHeight).toBeGreaterThan(0)

      fireEvent(input, 'focus', { nativeEvent: {} })
      fireEvent.changeText(input, 'Ленина, 10')

      expect(minHeight()).toBe(initialHeight)

      await user.press(getByRole('button', { name: 'Очистить поле' }))

      expect(input).toHaveDisplayValue('')
      expect(minHeight()).toBe(initialHeight)
    }
  )

  test.each([
    { name: 'сверху', inputStyle: { paddingTop: 16 } },
    { name: 'снизу', inputStyle: { paddingBottom: 8 } },
  ])(
    'сохраняет положение текста при отступе только $name',
    ({ inputStyle }) => {
      const { getByLabelText, getByText } = render(
        <InputText
          inputStyle={inputStyle}
          label='Город'
          placeholder='Город доставки'
        />
      )
      const placeholder = getByText('Город доставки', {
        includeHiddenElements: true,
      })
      const input = getByLabelText('Город')
      const offset = (element: typeof input) => {
        const { paddingTop, paddingBottom, paddingVertical } =
          StyleSheet.flatten(element.props.style)

        return (
          (paddingTop ?? paddingVertical) - (paddingBottom ?? paddingVertical)
        )
      }
      const before = offset(placeholder)
      fireEvent.changeText(input, 'Казань')

      expect(offset(input)).toBe(before)
    }
  )
})
