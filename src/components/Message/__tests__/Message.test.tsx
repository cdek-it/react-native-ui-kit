import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
} from '@tabler/icons-react-native'
import { render, screen, userEvent } from '@testing-library/react-native'
import { Image, Text, View } from 'react-native'

import { Message } from '../Message'
import { TestId } from '../testIds'

const CustomIcon = () => <View testID='CustomIcon' />

describe('Message', () => {
  test('показывает заголовок без ограничения строк и необязательную подпись', () => {
    render(
      <Message caption='Подробности' title='Длинный заголовок сообщения' />
    )

    expect(screen.getByText('Длинный заголовок сообщения')).not.toHaveProp(
      'numberOfLines'
    )
    expect(screen.getByText('Подробности')).toBeOnTheScreen()
  })

  test.each([
    { name: 'без severity', severity: undefined, icon: IconInfoCircle },
    { name: 'secondary', severity: 'secondary', icon: IconInfoCircle },
    { name: 'info', severity: 'info', icon: IconInfoCircle },
    { name: 'success', severity: 'success', icon: IconCircleCheck },
    { name: 'warning', severity: 'warning', icon: IconAlertTriangle },
    { name: 'danger', severity: 'danger', icon: IconAlertCircle },
  ] as const)('показывает штатную иконку для $name', ({ severity, icon }) => {
    render(<Message severity={severity} title='Сообщение' />)

    expect(screen.UNSAFE_queryByType(icon)).not.toBeNull()
  })

  test('показывает пользовательскую иконку и скрывает её через hiddenIcon', () => {
    const { rerender } = render(<Message Icon={CustomIcon} title='Сообщение' />)

    expect(
      screen.getByTestId('CustomIcon', { includeHiddenElements: true })
    ).toBeOnTheScreen()

    rerender(<Message hiddenIcon Icon={CustomIcon} title='Сообщение' />)

    expect(
      screen.queryByTestId('CustomIcon', { includeHiddenElements: true })
    ).toBeNull()
    expect(
      screen.queryByTestId(TestId.Icon, { includeHiddenElements: true })
    ).toBeNull()
  })

  test('изображение заменяет SVG и скрывается вместе с областью иконки', () => {
    const props = {
      Icon: CustomIcon,
      title: 'Сообщение',
      imageSource: { uri: 'file:///icon.png' },
    }
    const { rerender } = render(<Message {...props} />)
    const hidden = { includeHiddenElements: true }

    expect(screen.UNSAFE_getByType(Image).props.source).toStrictEqual(
      props.imageSource
    )
    expect(screen.queryByTestId('CustomIcon', hidden)).toBeNull()

    rerender(<Message {...props} hiddenIcon />)

    expect(screen.UNSAFE_queryByType(Image)).toBeNull()
  })

  test.each([
    { name: 'только body', body: <Text>Содержимое</Text>, footer: undefined },
    { name: 'только footer', body: undefined, footer: <Text>Действия</Text> },
    {
      name: 'обе ноды',
      body: <Text>Содержимое</Text>,
      footer: <Text>Действия</Text>,
    },
  ])('отображает независимое содержимое: $name', ({ body, footer }) => {
    render(<Message body={body} footer={footer} title='Сообщение' />)

    expect(!!screen.queryByText('Содержимое')).toBe(!!body)
    expect(!!screen.queryByText('Действия')).toBe(!!footer)
  })

  test('не создаёт секцию body для отсутствующих нод', () => {
    render(<Message body={[]} footer={false} title='Сообщение' />)

    expect(screen.queryByTestId(TestId.Body)).toBeNull()
    expect(screen.queryByTestId(TestId.Caption)).toBeNull()
  })

  test('сохраняет пользовательский testID корня', () => {
    render(<Message testID='CustomMessage' title='Сообщение' />)

    expect(screen.root).toHaveProp('testID', 'CustomMessage')
  })

  test('показывает кнопку только пока передан onClose', () => {
    const { rerender } = render(<Message title='Сообщение' />)

    expect(screen.queryByRole('button')).toBeNull()

    rerender(<Message title='Сообщение' onClose={jest.fn()} />)

    expect(screen.getByRole('button', { name: 'Закрыть' })).toBeOnTheScreen()

    rerender(<Message title='Сообщение' />)

    expect(screen.queryByRole('button')).toBeNull()
  })

  test('вызывает onClose без аргументов и оставляет сообщение видимым', async () => {
    const onClose = jest.fn()
    const user = userEvent.setup()
    render(<Message title='Сообщение' onClose={onClose} />)

    await user.press(screen.getByRole('button', { name: 'Закрыть' }))

    expect(onClose).toHaveBeenCalledExactlyOnceWith()
    expect(screen.getByText('Сообщение')).toBeOnTheScreen()
  })
})
