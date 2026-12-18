import type { Meta, StoryObj } from '@storybook/react'

import { ProgressBar } from './ProgressBar'

const meta: Meta<typeof ProgressBar> = {
  title: 'Misc/ProgressBar',
  tags: ['migration:excluded'],
  component: ProgressBar,
  args: { showValue: false, value: 20, style: { height: 7 } },
}

export default meta

const ProgressBarStory: StoryObj<typeof ProgressBar> = {}

export { ProgressBarStory as ProgressBar }
