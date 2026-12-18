import { IconArrowDownRight } from '@tabler/icons-react-native'
import { act, render, userEvent, waitFor } from '@testing-library/react-native'

import { Pressable } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'

import lightComponentTokens from '../../../theme/tokens/components/light.json'
import {
  type SelectButtonItemProps,
  SelectButtonItem,
} from '../SelectButtonItem'

type SelectButtonItemTestProps = Partial<
  Omit<SelectButtonItemProps, 'position'>
> & { readonly position?: number; readonly withPositionControl?: boolean }

const toRgba = (color: string) => {
  const red = Number.parseInt(color.slice(1, 3), 16)
  const green = Number.parseInt(color.slice(3, 5), 16)
  const blue = Number.parseInt(color.slice(5, 7), 16)

  return `rgba(${red}, ${green}, ${blue}, 1)`
}

const TestComponent = ({
  position: positionProp = 0,
  onPress = jest.fn(),
  index = 0,
  withPositionControl,
  ...rest
}: SelectButtonItemTestProps) => {
  const position = useSharedValue(positionProp)

  return (
    <>
      <SelectButtonItem
        index={index}
        position={position}
        onPress={onPress}
        {...rest}
      />
      {withPositionControl ? (
        <Pressable
          testID='ChangePosition'
          onPress={() => {
            position.value += 1
          }}
        />
      ) : null}
    </>
  )
}

describe('SelectButtonItem', () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers())
    jest.useRealTimers()
  })

  test('отображает текст кнопки', () => {
    const { getByText } = render(<TestComponent label='Текст кнопки' />)

    expect(getByText('Текст кнопки')).toBeDefined()
  })

  test.each([
    {
      name: 'показывает переданную иконку по умолчанию',
      props: { Icon: IconArrowDownRight },
      isVisible: true,
    },
    {
      name: 'скрывает иконку при showIcon=false',
      props: { Icon: IconArrowDownRight, showIcon: false },
      isVisible: false,
    },
    {
      name: 'не отображает отсутствующую иконку',
      props: { showIcon: true },
      isVisible: false,
    },
  ])('$name', ({ props, isVisible }) => {
    const { queryAllByTestId } = render(<TestComponent {...props} />)

    expect(queryAllByTestId('SelectButtonItem_Icon').length > 0).toBe(isVisible)
  })

  test('сегмент только с иконкой сохраняет доступное имя без пустой подписи', () => {
    const { getByRole, queryByTestId } = render(
      <TestComponent Icon={IconArrowDownRight} accessibilityLabel='Список' />
    )

    expect(getByRole('button', { name: 'Список' })).toBeOnTheScreen()
    expect(queryByTestId('SelectButtonItem_Text')).toBeNull()
  })

  test('использует переданный testID', () => {
    const { getByTestId } = render(<TestComponent testID='CustomTestId' />)

    expect(getByTestId('CustomTestId')).toBeDefined()
  })

  test('вызывает onPress при нажатии', async () => {
    const mockedOnPress = jest.fn()
    const { getByTestId } = render(<TestComponent onPress={mockedOnPress} />)
    const user = userEvent.setup()

    await user.press(getByTestId('SelectButtonItem_TouchableOpacity'))

    expect(mockedOnPress).toHaveBeenCalledOnce()
  })

  test('не вызывает onPress, если кнопка недоступна', async () => {
    const mockedOnPress = jest.fn()
    const { getByTestId } = render(
      <TestComponent disabled onPress={mockedOnPress} />
    )
    const user = userEvent.setup()
    const button = getByTestId('SelectButtonItem_TouchableOpacity')

    expect(button).toBeDisabled()

    await user.press(button)

    expect(mockedOnPress).not.toHaveBeenCalled()
  })

  describe('изменение позиции', () => {
    test('обновляет цвет текста и иконки', async () => {
      const { getAllByTestId, getByTestId, getByRole } = render(
        <TestComponent
          withPositionControl
          Icon={IconArrowDownRight}
          label='Текст'
        />
      )
      const user = userEvent.setup()
      const icon = getAllByTestId('SelectButtonItem_Icon')[0]
      const text = getByTestId('SelectButtonItem_Text')

      await waitFor(() => {
        expect(getByRole('button', { selected: true })).toBeOnTheScreen()
        expect(icon).toHaveProp(
          'stroke',
          lightComponentTokens.selectbutton.extend.checkedColor
        )
        expect(text).toHaveAnimatedStyle({
          color: toRgba(lightComponentTokens.selectbutton.extend.checkedColor),
        })
      })

      await user.press(getByTestId('ChangePosition'))
      act(() => jest.advanceTimersByTime(600))

      await waitFor(() => {
        expect(getByRole('button', { selected: false })).toBeOnTheScreen()
        expect(icon).toHaveProp(
          'stroke',
          lightComponentTokens.selectbutton.colorScheme.extend.color
        )
        expect(text).toHaveAnimatedStyle({
          color: toRgba(
            lightComponentTokens.selectbutton.colorScheme.extend.color
          ),
        })
      })
    })
  })
})
