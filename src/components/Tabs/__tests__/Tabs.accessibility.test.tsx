import { IconUser } from '@tabler/icons-react-native'
import { render } from '@testing-library/react-native'
import { Text } from 'react-native'

import { Tabs } from '..'

const items = [
  {
    key: 'active',
    label: 'Активные',
    Icon: IconUser,
    badge: (
      <Text accessible accessibilityLabel='Счётчик'>
        12
      </Text>
    ),
  },
  { key: 'archive', label: 'Завершённые' },
]

describe('Tabs — доступность', () => {
  test('использует отдельное доступное имя, сохраняя видимую подпись и badge', () => {
    const screen = render(
      <Tabs
        activeIndex={0}
        items={[
          { ...items[0], accessibilityLabel: 'Активные, 12 заказов' },
          items[1],
        ]}
        onChange={jest.fn()}
      />
    )

    expect(
      screen.getByRole('tab', { name: 'Активные, 12 заказов', selected: true })
    ).toBeOnTheScreen()
    expect(screen.getByText('Активные')).toBeOnTheScreen()
    expect(
      screen.getByText('12', { includeHiddenElements: true })
    ).toBeOnTheScreen()
    expect(screen.queryByText('Активные, 12 заказов')).toBeNull()
    expect(screen.getByRole('tab', { name: 'Завершённые' })).toBeOnTheScreen()
  })

  test('представляет каждую вкладку одним tab с именем из подписи', () => {
    const screen = render(
      <Tabs activeIndex={0} items={items} onChange={jest.fn()} />
    )

    expect(screen.getAllByRole('tab')).toHaveLength(2)
    expect(
      screen.getByRole('tab', {
        name: 'Активные',
        selected: true,
        disabled: false,
      })
    ).toBeOnTheScreen()
    expect(
      screen.getByRole('tab', { name: 'Завершённые', selected: false })
    ).toBeOnTheScreen()
    expect(screen.queryByLabelText('Счётчик')).toBeNull()
    expect(screen.queryByRole('image')).toBeNull()
  })

  test('после общей блокировки сохраняет состояние каждой вкладки и текущий выбор', () => {
    const props = {
      activeIndex: 1,
      items: [
        { ...items[0], disabled: false },
        { ...items[1], disabled: true },
      ],
      onChange: jest.fn(),
    }
    const screen = render(<Tabs disabled {...props} />)

    expect(screen.getAllByRole('tab', { disabled: true })).toHaveLength(2)

    screen.rerender(<Tabs {...props} />)

    expect(screen.getByRole('tab', { name: 'Активные' })).toBeEnabled()
    expect(screen.getByRole('tab', { selected: true })).toBeDisabled()
    expect(props.onChange).not.toHaveBeenCalled()
  })

  test('обновляет selected из activeIndex и сохраняет disabled', () => {
    const props = { disabled: true, items, onChange: jest.fn() }
    const screen = render(<Tabs {...props} activeIndex={0} />)

    expect(screen.getAllByRole('tab', { disabled: true })).toHaveLength(2)
    expect(
      screen.getByRole('tab', { name: 'Активные', selected: true })
    ).toBeOnTheScreen()

    screen.rerender(<Tabs {...props} activeIndex={1} />)

    expect(
      screen.getByRole('tab', { selected: true, disabled: true })
    ).toHaveTextContent('Завершённые')
  })
})
