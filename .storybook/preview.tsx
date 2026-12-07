import type { Preview } from '@storybook/react'
import { StyleSheet } from 'react-native-unistyles'
import { View } from 'react-native'
import { TooltipProvider } from '../src/components/Tooltip'

import { StorybookToolbar } from './StorybookToolbar'

const preview: Preview = {
  decorators: [
    (Story, context) => {
      const componentName = context.title.substring(
        context.title.lastIndexOf('/') + 1
      )
      const title =
        componentName === context.name
          ? componentName
          : `${componentName} · ${context.name}`

      return (
        <>
          <StorybookToolbar title={title} />
          <TooltipProvider>
            <View
              style={[
                styles.container,
                context.parameters.layout === 'fullscreen' && styles.fullWidth,
              ]}
            >
              <Story />
            </View>
          </TooltipProvider>
        </>
      )
    },
  ],
  parameters: {
    options: {
      storySort: {
        method: 'alphabetical',
        includeNames: true,
        order: ['*', 'Typography', ['Overview', '*']],
      },
    },
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/ } },
  },
}

export default preview

const styles = StyleSheet.create(({ semantic }, rt) => ({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor:
      rt.themeName === 'dark'
        ? semantic.colorScheme.color.bg.surface.canvas.default
        : semantic.colorScheme.color.bg.surface.default.default,
  },
  fullWidth: { paddingHorizontal: 0 },
}))
