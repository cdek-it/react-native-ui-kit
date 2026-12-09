import type { ArgTypes } from '@storybook/react'

import { CaptionSeverity, type CaptionSeverityProps } from '..'

export interface CaptionStoryArgs {
  showCaption: boolean
  'caption.text': string
  'caption.variant': NonNullable<CaptionSeverityProps['variant']>
  'caption.showIcon': boolean
}

export const captionArgs: CaptionStoryArgs = {
  showCaption: false,
  'caption.text': '',
  'caption.variant': 'base',
  'caption.showIcon': false,
}

export const captionArgTypes: ArgTypes<CaptionStoryArgs> = {
  showCaption: { control: 'boolean' },
  'caption.text': { control: 'text', if: { arg: 'showCaption' } },
  'caption.variant': {
    control: 'select',
    options: ['base', 'info', 'success', 'warning', 'danger'],
    if: { arg: 'showCaption' },
  },
  'caption.showIcon': { control: 'boolean', if: { arg: 'showCaption' } },
}

export const getCaptionStoryProps = <T extends CaptionStoryArgs>({
  showCaption,
  'caption.text': text,
  'caption.variant': variant,
  'caption.showIcon': showIcon,
  ...props
}: T) => ({
  props,
  caption:
    showCaption && text ? (
      <CaptionSeverity showIcon={showIcon} variant={variant}>
        {text}
      </CaptionSeverity>
    ) : undefined,
  captionHint: showCaption ? text || undefined : undefined,
})
