import { render } from '@testing-library/react-native'
import { Appearance, Text } from 'react-native'
import { UnistylesRuntime } from 'react-native-unistyles'

import { StorybookShell } from '../StorybookShell'

describe('StorybookShell', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  test.each(['dark', 'light'] as const)(
    'после пересоздания экрана сохраняет выбранную тему %s',
    (selected) => {
      const initial = selected === 'dark' ? 'light' : 'dark'
      const scheme = jest
        .spyOn(Appearance, 'getColorScheme')
        .mockReturnValue(initial)
      const shell = (
        <StorybookShell>
          <Text>Story</Text>
        </StorybookShell>
      )
      const { unmount } = render(shell)

      expect(UnistylesRuntime.setTheme).toHaveBeenLastCalledWith(initial)

      unmount()
      scheme.mockReturnValue(selected)
      render(shell)

      expect(UnistylesRuntime.setTheme).toHaveBeenLastCalledWith(selected)
    }
  )
})
