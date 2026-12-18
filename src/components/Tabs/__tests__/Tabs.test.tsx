import { IconUser } from '@tabler/icons-react-native'
import {
  fireEvent,
  render,
  userEvent,
  within,
} from '@testing-library/react-native'
import { PixelRatio, Text, View } from 'react-native'

import { TabPanel, Tabs, type TabsProps } from '..'
import { Badge } from '../../Badge'
import { TabItem, TestId } from '../TabItem/TabItem'

const items: TabsProps['items'] = [
  { key: 'active', label: 'Активные', testID: 'ActiveOrdersTabButton' },
  { key: 'archive', label: 'Завершённые', testID: 'ArchiveOrdersTabButton' },
]

describe('Tabs', () => {
  test.each(['content', 'equal'] as const)(
    'сообщает индекс без переключения до обновления activeIndex при layout=%s',
    async (layout) => {
      const onChange = jest.fn()
      const props = { activeIndex: 0, layout, items, onChange }
      const screen = render(<Tabs {...props} />)

      await userEvent.setup().press(screen.getByText('Завершённые'))

      expect(onChange).toHaveBeenCalledOnce()
      expect(onChange).toHaveBeenCalledWith(1)
      expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(
        'Активные'
      )

      screen.rerender(<Tabs {...props} activeIndex={1} />)

      expect(screen.getByRole('tab', { selected: true })).toHaveTextContent(
        'Завершённые'
      )
      expect(onChange).toHaveBeenCalledOnce()
    }
  )

  test('не вызывает callback при повторном нажатии выбранной вкладки', async () => {
    const onChange = jest.fn()
    const screen = render(
      <Tabs activeIndex={0} items={items} onChange={onChange} />
    )

    await userEvent.setup().press(screen.getByText('Активные'))

    expect(onChange).not.toHaveBeenCalled()
  })

  test('не вызывает onChange при disabled', async () => {
    const onChange = jest.fn()
    const screen = render(
      <Tabs disabled activeIndex={0} items={items} onChange={onChange} />
    )
    const user = userEvent.setup()

    await user.press(screen.getByText('Активные'))
    await user.press(screen.getByText('Завершённые'))

    expect(onChange).not.toHaveBeenCalled()
  })

  test('игнорирует отключённую вкладку и сохраняет индексы доступных вкладок', async () => {
    const onChange = jest.fn()
    const tabs = [
      items[0],
      { key: 'drafts', label: 'Черновики', disabled: true },
      items[1],
    ]
    const screen = render(
      <Tabs activeIndex={0} items={tabs} onChange={onChange} />
    )
    const user = userEvent.setup()

    await user.press(screen.getByRole('tab', { name: 'Черновики' }))

    expect(onChange).not.toHaveBeenCalled()

    await user.press(screen.getByRole('tab', { name: 'Завершённые' }))

    expect(onChange).toHaveBeenCalledWith(2)
  })

  test('сохраняет testID кнопок SuperApp и передаёт индекс нажатия', async () => {
    const onChange = jest.fn()
    const screen = render(
      <Tabs activeIndex={0} items={items} onChange={onChange} />
    )

    expect(screen.getByTestId('ActiveOrdersTabButton')).toBeEnabled()

    await userEvent.setup().press(screen.getByTestId('ArchiveOrdersTabButton'))

    expect(onChange).toHaveBeenCalledWith(1)
  })

  test('сохраняет прежние testID, если не задан testID элемента', () => {
    const screen = render(
      <Tabs
        activeIndex={0}
        items={items.map(({ testID: _, ...item }) => item)}
        testID='OrdersTabs'
        onChange={jest.fn()}
      />
    )

    expect(screen.getByTestId('OrdersTabs')).toBeOnTheScreen()
    expect(screen.getByTestId(`${TestId.Container}0`)).toHaveTextContent(
      'Активные'
    )
    expect(screen.getByTestId(`${TestId.Container}1`)).toHaveTextContent(
      'Завершённые'
    )
  })

  test('передаёт onLayout корневого контейнера для измерений в приложении', () => {
    const onLayout = jest.fn()
    const screen = render(
      <Tabs
        activeIndex={0}
        items={items}
        testID='OrdersTabs'
        onChange={jest.fn()}
        onLayout={onLayout}
      />
    )
    const event = {
      nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 54 } },
    }

    fireEvent(screen.getByTestId('OrdersTabs'), 'layout', event)

    expect(onLayout).toHaveBeenCalledWith(event)
  })

  test('выравнивает вкладки по самой широкой и пересчитывает ширину при её удалении', () => {
    const pixel = 1 / PixelRatio.get()
    const props = {
      activeIndex: 0,
      layout: 'equal',
      scrollable: true,
      onChange: jest.fn(),
    } as const
    const screen = render(<Tabs {...props} items={items} />)
    const measurements = within(
      screen.getByTestId('TabsWidthMeasurements', {
        includeHiddenElements: true,
      })
    )

    fireEvent(
      measurements.getByText('Активные', { includeHiddenElements: true }),
      'layout',
      { nativeEvent: { layout: { width: 106 - pixel } } }
    )
    fireEvent(
      measurements.getByText('Завершённые', { includeHiddenElements: true }),
      'layout',
      { nativeEvent: { layout: { width: 120 - pixel } } }
    )

    expect(screen.getAllByRole('tab')).toHaveLength(2)
    expect(screen.getByTestId('ActiveOrdersTabButton')).toHaveStyle({
      width: 120,
    })
    expect(screen.getByTestId('ArchiveOrdersTabButton')).toHaveStyle({
      width: 120,
    })

    screen.rerender(<Tabs {...props} items={items.slice(0, 1)} />)

    expect(screen.getByTestId('ActiveOrdersTabButton')).toHaveStyle({
      width: 106,
    })

    screen.rerender(<Tabs {...props} items={items} />)

    expect(screen.getByTestId('ActiveOrdersTabButton')).toHaveStyle({
      width: 106,
    })

    screen.rerender(
      <Tabs {...props} items={items.slice(0, 1)} minTabWidth={120} />
    )

    expect(screen.getByTestId('ActiveOrdersTabButton')).toHaveStyle({
      width: 120,
    })
  })

  test('учитывает изменения ширины badge без дублирования badge и иконки', () => {
    const Icon = () => <View testID='OrdersTabIcon' />
    const props = {
      activeIndex: 0,
      layout: 'equal',
      scrollable: true,
      onChange: jest.fn(),
    } as const
    const screen = render(
      <Tabs
        {...props}
        items={[{ ...items[0], Icon, badge: <Text>12</Text> }, items[1]]}
      />
    )
    const hidden = { includeHiddenElements: true }
    const measurements = within(
      screen.getByTestId('TabsWidthMeasurements', hidden)
    )
    const badge = screen.getByText('12', hidden)

    expect(screen.getByTestId('OrdersTabIcon', hidden)).toBeOnTheScreen()

    fireEvent(measurements.getByText('Активные', hidden), 'layout', {
      nativeEvent: { layout: { width: 100 - 1 / PixelRatio.get() } },
    })
    fireEvent(badge, 'layout', { nativeEvent: { layout: { width: 32 } } })

    expect(screen.getByTestId('ArchiveOrdersTabButton')).toHaveStyle({
      width: 132,
    })

    fireEvent(badge, 'layout', { nativeEvent: { layout: { width: 16 } } })

    expect(screen.getByTestId('ArchiveOrdersTabButton')).toHaveStyle({
      width: 116,
    })

    screen.rerender(
      <Tabs {...props} items={[{ ...items[0], Icon }, items[1]]} />
    )

    expect(screen.getByTestId('ArchiveOrdersTabButton')).toHaveStyle({
      width: 100,
    })
  })

  test('сохраняет подпись, иконку и badge вкладки', () => {
    const screen = render(
      <Tabs
        activeIndex={0}
        items={[
          {
            key: 'active',
            label: 'Активные',
            Icon: IconUser,
            badge: <Badge>99</Badge>,
          },
        ]}
        onChange={jest.fn()}
      />
    )

    expect(screen.getByText('Активные')).toBeOnTheScreen()
    expect(
      screen.getByText('99', { includeHiddenElements: true })
    ).toBeOnTheScreen()
    expect(
      screen.getAllByTestId('SvgUniversalComponent', {
        includeHiddenElements: true,
      })[0]
    ).toBeOnTheScreen()
  })
})

describe('TabItem', () => {
  test('передаёт собственный индекс при нажатии', async () => {
    const onPress = jest.fn()
    const screen = render(
      <TabItem index={3} label='Доставка' tabKey='delivery' onPress={onPress} />
    )

    await userEvent.setup().press(screen.getByText('Доставка'))

    expect(onPress).toHaveBeenCalledWith(3)
  })
})

describe('TabPanel', () => {
  test('показывает только содержимое выбранной панели', () => {
    const screen = render(
      <TabPanel activeIndex={0} index={0}>
        <Text>Заказы</Text>
      </TabPanel>
    )

    expect(screen.getByText('Заказы')).toBeOnTheScreen()

    screen.rerender(
      <TabPanel activeIndex={1} index={0}>
        <Text>Заказы</Text>
      </TabPanel>
    )

    expect(screen.queryByText('Заказы')).toBeNull()
  })
})
