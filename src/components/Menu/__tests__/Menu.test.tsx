import { render, userEvent } from '@testing-library/react-native'

import { Menu, MenuItem, MenuItemGroup, MenuItemTemplate } from '..'

describe('Menu', () => {
  test('сохраняет выбор приложения при нажатии на пункт другой группы', async () => {
    const user = userEvent.setup()
    const openProfile = jest.fn()
    const { getByRole, getAllByRole } = render(
      <Menu>
        <MenuItem selected title='Отправления' />
        <MenuItemGroup separator title='Аккаунт'>
          <MenuItem title='Профиль' onPress={openProfile} />
          <MenuItem disabled title='Документы' />
        </MenuItemGroup>
      </Menu>
    )

    expect(getByRole('header', { name: 'Аккаунт' })).toBeOnTheScreen()
    expect(getAllByRole('button')).toHaveLength(3)
    expect(getByRole('button', { name: 'Документы' })).toBeDisabled()

    await user.press(getByRole('button', { name: 'Профиль' }))

    expect(openProfile).toHaveBeenCalledOnce()
    expect(getByRole('button', { selected: true })).toHaveAccessibleName(
      'Отправления'
    )
  })

  test('поддерживает прежнее имя пункта меню без обёртки', () => {
    expect(MenuItemTemplate).toBe(MenuItem)
  })
})

describe('MenuItemGroup', () => {
  test('показывает пункты без заголовка и вне контейнера меню', () => {
    const { queryByRole, getByRole } = render(
      <MenuItemGroup>
        <MenuItemTemplate caption='Для курьера' title='Адреса' />
      </MenuItemGroup>
    )

    expect(queryByRole('header')).toBeNull()
    expect(getByRole('button', { name: 'Адреса' })).toHaveAccessibilityValue({
      text: 'Для курьера',
    })
  })
})
