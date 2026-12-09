import { IconArrowDownRight } from '@tabler/icons-react-native'
import { render, userEvent } from '@testing-library/react-native'
import { View } from 'react-native'

import {
  ToggleButton,
  type ToggleButtonProps,
  ToggleButtonTestId,
} from '../ToggleButton'

describe('ToggleButton', () => {
  const defaultProps: ToggleButtonProps = { onPress: jest.fn() }

  describe('snapshots', () => {
    beforeAll(() => {
      jest.mock(
        'react-native/Libraries/Components/Pressable/Pressable',
        () => ({ default: 'Pressable' })
      )
    })

    afterAll(() => {
      jest.unmock('react-native/Libraries/Components/Pressable/Pressable')
    })

    test('default', () => {
      const { toJSON } = render(<ToggleButton {...defaultProps} />)

      expect(toJSON()).toMatchSnapshot()
    })
  })

  test('should render PNG Icon as Image', () => {
    const { getByTestId } = render(
      <ToggleButton
        {...defaultProps}
        iconOnly
        Image={require('../hotels.png')}
      />
    )
    const icon = getByTestId(ToggleButtonTestId.icon, {
      includeHiddenElements: true,
    })

    expect(icon.type).toBe('Image')
  })

  test('should render SVG Icon as Svg (uri)', async () => {
    const originalFetch = global.fetch
    jest
      .spyOn(global, 'fetch')
      .mockImplementation()
      .mockResolvedValue({
        ok: true,
        status: 200,
        text: async () =>
          '<svg width="10" height="10"><path d="M0 0h10v10H0z" /></svg>',
      } as Response)

    try {
      const { findByTestId } = render(
        <ToggleButton
          {...defaultProps}
          iconOnly
          Icon={{ uri: 'https://example.com/icon.svg' }}
        />
      )
      const icon = await findByTestId(ToggleButtonTestId.icon, {
        includeHiddenElements: true,
      })

      expect(icon.type).toBe('RNSVGSvgView')
    } finally {
      global.fetch = originalFetch
    }
  })

  test('should render SVG Icon as Svg (xml)', () => {
    const { getByTestId } = render(
      <ToggleButton
        {...defaultProps}
        iconOnly
        Icon={{
          xml: '<svg width="10" height="10"><path d="M0 0h10v10H0z" /></svg>',
        }}
      />
    )
    const icon = getByTestId(ToggleButtonTestId.icon, {
      includeHiddenElements: true,
    })

    expect(icon.type).toBe('RNSVGSvgView')
  })

  test('should render non-svg uri Icon as Image', () => {
    const { getByTestId } = render(
      <ToggleButton
        {...defaultProps}
        iconOnly
        Image={{ uri: 'https://example.com/icon.png' }}
      />
    )
    const icon = getByTestId(ToggleButtonTestId.icon, {
      includeHiddenElements: true,
    })

    expect(icon.type).toBe('Image')
  })

  test('should render numeric Icon as Image', () => {
    const { getByTestId } = render(
      <ToggleButton {...defaultProps} iconOnly Image={1} />
    )
    const icon = getByTestId(ToggleButtonTestId.icon, {
      includeHiddenElements: true,
    })

    expect(icon.type).toBe('Image')
  })

  test('исключает декоративную иконку из доступности даже без подписи кнопки', () => {
    const Icon = () => (
      <View
        accessible
        accessibilityLabel='Сохранить'
        accessibilityRole='image'
        testID='CustomIcon'
      />
    )
    const { getByTestId, queryByRole } = render(
      <ToggleButton Icon={Icon} onPress={jest.fn()} />
    )

    expect(queryByRole('image', { name: 'Сохранить' })).toBeNull()
    expect(
      getByTestId('CustomIcon', { includeHiddenElements: true })
    ).toBeOnTheScreen()
  })

  test('использует accessibilityLabel как имя кнопки с одной иконкой', () => {
    const { getByRole, queryByText } = render(
      <ToggleButton
        {...defaultProps}
        iconOnly
        Icon={IconArrowDownRight}
        accessibilityLabel='Сохранить'
        accessibilityRole='button'
        label='Подпись'
      />
    )

    expect(getByRole('button', { name: 'Сохранить' })).toBeVisible()
    expect(queryByText('Подпись')).toBeNull()
  })

  test('should handle press', async () => {
    const mockedOnPress = jest.fn()
    const { queryByTestId } = render(<ToggleButton onPress={mockedOnPress} />)
    const pressable = queryByTestId(ToggleButtonTestId.root)
    const user = userEvent.setup()

    await user.press(pressable)

    expect(mockedOnPress).toHaveBeenCalledWith(expect.any(Object))
  })

  test('should NOT handle press', async () => {
    const mockedOnPress = jest.fn()
    const { queryByTestId } = render(
      <ToggleButton disabled onPress={mockedOnPress} />
    )
    const pressable = queryByTestId(ToggleButtonTestId.root)
    const user = userEvent.setup()

    await user.press(pressable)

    expect(mockedOnPress).not.toHaveBeenCalled()
  })
})
