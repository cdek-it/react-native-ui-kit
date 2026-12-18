import type { ReactNode } from 'react'
import { Appearance } from 'react-native'

import { ThemeContextProvider, ThemeVariant } from '../src/theme'

export const StorybookShell = ({
  children,
}: {
  readonly children: ReactNode
}) => {
  const initialTheme =
    Appearance.getColorScheme() === 'dark'
      ? ThemeVariant.Dark
      : ThemeVariant.Light

  return (
    <ThemeContextProvider initialTheme={initialTheme}>
      {children}
    </ThemeContextProvider>
  )
}
