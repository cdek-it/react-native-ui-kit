import { render, screen, userEvent } from '@testing-library/react-native'
import { Text } from 'react-native'

import { Toast } from '../Toast'

describe('Toast', () => {
  test('передаёт закрытие родителю и сохраняет содержимое до обновления props', async () => {
    const onClose = jest.fn()
    const { rerender } = render(
      <Toast
        body={<Text>Заказ 123</Text>}
        caption='Можно вернуть'
        footer={<Text>Отменить</Text>}
        title='Заказ скрыт'
        onClose={onClose}
      />
    )
    await userEvent
      .setup()
      .press(screen.getByRole('button', { name: 'Закрыть' }))

    expect(onClose).toHaveBeenCalledOnce()

    for (const text of [
      'Заказ скрыт',
      'Можно вернуть',
      'Отменить',
      'Заказ 123',
    ])
      expect(screen.getByText(text)).toBeOnTheScreen()

    rerender(<Toast title='Готово' />)

    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByText('Отменить')).toBeNull()
  })

  test('округляет остаток вверх и оставляет карточку при нуле', () => {
    const { rerender } = render(<Toast remainingMs={1001} title='Сохранено' />)

    expect(
      screen.getByText('2', { includeHiddenElements: true })
    ).toBeOnTheScreen()

    rerender(<Toast remainingMs={0} title='Сохранено' />)

    expect(
      screen.getByText('0', { includeHiddenElements: true })
    ).toBeOnTheScreen()
  })
})
