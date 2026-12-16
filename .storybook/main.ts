import type { StorybookConfig } from '@storybook/react-native'

const main: StorybookConfig = {
  stories: ['../src/**/*.stories.?(ts|tsx|js|jsx)'],
  features: { ondeviceBackgrounds: false },
  storySorts: [
    {
      method: 'alphabetical',
      includeNames: true,
      order: ['*', 'Typography', ['Overview', '*']],
    },
  ],
}

export default main
