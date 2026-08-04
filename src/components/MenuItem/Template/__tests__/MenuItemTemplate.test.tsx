import { IconChevronRight, IconUser } from '@tabler/icons-react-native'
import { fireEvent, render, userEvent } from '@testing-library/react-native'
import { Text } from 'react-native'

import { MenuItemTemplate } from '../MenuItemTemplate'

describe('MenuItemTemplate', () => {
  test('показывает заголовок, подпись и дополнительное содержимое', () => {
    const { getByRole, getByText } = render(
      <MenuItemTemplate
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
      <MenuItemTemplate badgeSeverity='warning' title='Профиль' />
    )

    expect(queryByTestId('MenuItemIconBadge')).toBeNull()

    rerender(
      <MenuItemTemplate
        Icon={IconUser}
        badgeSeverity='warning'
        title='Профиль'
      />
    )
    const badge = getByTestId('MenuItemIconBadge')
    fireEvent(badge, 'layout', {
      nativeEvent: { layout: { width: 7, height: 7 } },
    })

    expect(badge).toBeOnTheScreen()
  })

  test('нажатие вызывает onPress, выбор меняется только через selected', async () => {
    const user = userEvent.setup()
    const onPress = jest.fn()
    const { getByRole, rerender } = render(
      <MenuItemTemplate title='Профиль' onPress={onPress} />
    )
    await user.press(getByRole('button', { name: 'Профиль' }))

    expect(onPress).toHaveBeenCalledOnce()
    expect(getByRole('button', { selected: false })).toBeOnTheScreen()

    rerender(
      <MenuItemTemplate disabled selected title='Профиль' onPress={onPress} />
    )
    const disabled = getByRole('button', { selected: true })

    expect(disabled).toBeDisabled()

    await user.press(disabled)

    expect(onPress).toHaveBeenCalledOnce()
  })

  test('отражает selected в доступном состоянии', () => {
    const { getByRole, rerender } = render(
      <MenuItemTemplate
        aria-selected
        accessibilityState={{ selected: true }}
        selected={false}
        title='Menu item'
      />
    )

    expect(getByRole('button', { selected: false })).toBeOnTheScreen()

    rerender(
      <MenuItemTemplate
        selected
        accessibilityState={{ selected: false }}
        aria-selected={false}
        title='Menu item'
      />
    )

    expect(getByRole('button', { selected: true })).toBeOnTheScreen()
  })
})
