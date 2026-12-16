import { IconChevronRight, IconUser } from '@tabler/icons-react-native'
import { fireEvent, render, userEvent } from '@testing-library/react-native'
import { Text } from 'react-native'

import { MenuItem } from '../MenuItem'

describe('MenuItem', () => {
  test('показывает заголовок, подпись и дополнительное содержимое', () => {
    const { getByRole, getByText } = render(
      <MenuItem
        separator
        PrefixIcon={IconUser}
        SuffixIcon={IconChevronRight}
        caption='Уведомления о заказах'
        extra={<Text>Включены</Text>}
        title='Настройки'
      />
    )

    expect(getByRole('button', { name: 'Настройки' })).toHaveAccessibilityValue(
      { text: 'Уведомления о заказах' }
    )
    expect(getByText('Уведомления о заказах')).toBeOnTheScreen()
    expect(getByText('Включены')).toBeOnTheScreen()
  })

  test('показывает бейдж только при наличии основной иконки', () => {
    const { getByTestId, queryByTestId, rerender } = render(
      <MenuItem badgeSeverity='warning' title='Профиль' />
    )

    expect(queryByTestId('MenuItemIconBadge')).toBeNull()

    rerender(
      <MenuItem Icon={IconUser} badgeSeverity='warning' title='Профиль' />
    )

    expect(getByTestId('MenuItemIconBadge')).toBeOnTheScreen()

    rerender(<MenuItem Icon={IconUser} title='Профиль' />)

    expect(queryByTestId('MenuItemIconBadge')).toBeNull()
  })

  test('передаёт события фокуса, сохраняя выбор и доступное имя', () => {
    const onFocus = jest.fn()
    const onBlur = jest.fn()
    const onPress = jest.fn()
    const name = 'Профиль, есть обновления'
    const { getByRole } = render(
      <MenuItem
        selected
        Icon={IconUser}
        accessibilityLabel={name}
        badgeSeverity='info'
        title='Профиль'
        onBlur={onBlur}
        onFocus={onFocus}
        onPress={onPress}
      />
    )
    const button = getByRole('button', { name, selected: true })
    const event = { nativeEvent: { target: 1 } }

    fireEvent(button, 'focus', event)

    expect(onFocus).toHaveBeenCalledWith(event)

    fireEvent(button, 'blur', event)

    expect(onBlur).toHaveBeenCalledWith(event)
    expect(onPress).not.toHaveBeenCalled()
    expect(getByRole('button', { name, selected: true })).toBeOnTheScreen()
  })

  test('нажатие вызывает onPress, выбор меняется только через selected', async () => {
    const user = userEvent.setup()
    const onPress = jest.fn()
    const { getByRole, rerender } = render(
      <MenuItem title='Профиль' onPress={onPress} />
    )
    await user.press(getByRole('button', { name: 'Профиль' }))

    expect(onPress).toHaveBeenCalledOnce()
    expect(getByRole('button', { selected: false })).toBeOnTheScreen()

    rerender(<MenuItem disabled selected title='Профиль' onPress={onPress} />)
    const disabled = getByRole('button', { selected: true })

    expect(disabled).toBeDisabled()

    await user.press(disabled)

    expect(onPress).toHaveBeenCalledOnce()
  })

  test('отражает selected в доступном состоянии', () => {
    const { getByRole, rerender } = render(
      <MenuItem
        aria-selected
        accessibilityState={{ selected: true }}
        selected={false}
        title='Menu item'
      />
    )

    expect(getByRole('button', { selected: false })).toBeOnTheScreen()

    rerender(
      <MenuItem
        selected
        accessibilityState={{ selected: false }}
        aria-selected={false}
        title='Menu item'
      />
    )

    expect(getByRole('button', { selected: true })).toBeOnTheScreen()
  })
})
