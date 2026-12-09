import { render } from '@testing-library/react-native'
import Svg, { Circle, type SvgProps } from 'react-native-svg'

import { CaptionSeverity } from '../../..'

const CustomIcon = (props: SvgProps) => (
  <Svg {...props}>
    <Circle cx={7} cy={7} r={5} testID='CustomCaptionCircle' />
  </Svg>
)

describe('CaptionSeverity', () => {
  test('по умолчанию показывает текст подписи без иконки', () => {
    const { getByText, queryByTestId, queryByRole } = render(
      <CaptionSeverity>Подсказка к полю</CaptionSeverity>
    )

    expect(getByText('Подсказка к полю')).toBeOnTheScreen()
    expect(queryByTestId('CaptionSeverityIcon')).toBeNull()
    expect(queryByRole('button')).toBeNull()
  })

  test.each([
    { name: 'без иконки', showIcon: false },
    { name: 'с иконкой', showIcon: true },
  ])('объединяет подпись $name в доступный контейнер', ({ showIcon }) => {
    const { getByRole, getByTestId, getByText, getAllByRole } = render(
      <CaptionSeverity showIcon={showIcon}>Подсказка к полю</CaptionSeverity>
    )

    expect(getByRole('text', { name: 'Подсказка к полю' })).toBe(
      getByTestId('CaptionSeverity')
    )
    expect(getAllByRole('text')).toHaveLength(1)
    expect(getByText('Подсказка к полю')).toHaveProp('accessible', false)
  })

  test('showIcon управляет показом независимо от переданного SVG, а очистка Icon возвращает стандартную иконку', () => {
    const { getAllByTestId, getByText, queryByTestId, rerender } = render(
      <CaptionSeverity Icon={CustomIcon} variant='warning'>
        Проверьте адрес
      </CaptionSeverity>
    )

    expect(queryByTestId('CaptionSeverityIcon')).toBeNull()
    expect(queryByTestId('CustomCaptionCircle')).toBeNull()

    rerender(
      <CaptionSeverity showIcon Icon={CustomIcon} variant='warning'>
        Проверьте адрес
      </CaptionSeverity>
    )

    expect(getAllByTestId('CaptionSeverityIcon')[0]).toBeOnTheScreen()
    expect(getAllByTestId('CaptionSeverityIcon')[0]).toHaveProp(
      'accessible',
      false
    )
    expect(getAllByTestId('CustomCaptionCircle')[0]).toBeOnTheScreen()

    rerender(
      <CaptionSeverity showIcon variant='warning'>
        Проверьте адрес
      </CaptionSeverity>
    )

    expect(getAllByTestId('CaptionSeverityIcon')[0]).toBeOnTheScreen()
    expect(queryByTestId('CustomCaptionCircle')).toBeNull()

    rerender(
      <CaptionSeverity showIcon={false} variant='warning'>
        Проверьте адрес
      </CaptionSeverity>
    )

    expect(queryByTestId('CaptionSeverityIcon')).toBeNull()
    expect(getByText('Проверьте адрес')).toBeOnTheScreen()
  })

  test('передаёт заданные приложением accessibility props подписи', () => {
    const { getByRole } = render(
      <CaptionSeverity
        accessible
        accessibilityLabel='Ошибка сервера'
        accessibilityLiveRegion='polite'
        accessibilityRole='alert'
        variant='danger'
      >
        Попробуйте позже
      </CaptionSeverity>
    )

    expect(getByRole('alert', { name: 'Ошибка сервера' })).toHaveProp(
      'accessibilityLiveRegion',
      'polite'
    )
  })
})
