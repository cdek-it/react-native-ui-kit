import type { ArgTypes } from '@storybook/react'

import { CaptionSeverity, type CaptionSeverityProps } from '..'

export interface CaptionStoryArgs {
  showCaption: boolean
  'caption.text': string
  'caption.variant': 'text' | NonNullable<CaptionSeverityProps['variant']>
  'caption.showIcon': boolean
}

export const captionArgs: CaptionStoryArgs = {
  showCaption: false,
  'caption.text': '',
  'caption.variant': 'text',
  'caption.showIcon': false,
}

export const captionArgTypes: ArgTypes<CaptionStoryArgs> = {
  showCaption: { control: 'boolean' },
  'caption.text': { control: 'text', if: { arg: 'showCaption' } },
  'caption.variant': {
    control: 'select',
    options: ['text', 'base', 'info', 'success', 'warning', 'danger'],
    if: { arg: 'showCaption' },
  },
  'caption.showIcon': {
    control: 'boolean',
    if: { arg: 'showCaption' },
    description: 'Управляет иконкой у готового CaptionSeverity.',
  },
}

export const getCaptionStoryProps = <T extends CaptionStoryArgs>({
  showCaption,
  'caption.text': text,
  'caption.variant': variant,
  'caption.showIcon': showIcon,
  ...props
}: T) => {
  if (!showCaption || !text) {
    return { props, caption: undefined, captionHint: undefined }
  }

  if (variant === 'text') {
    return { props, caption: text, captionHint: undefined }
  }

  return {
    props,
    caption: (
      <CaptionSeverity showIcon={showIcon} variant={variant}>
        {text}
      </CaptionSeverity>
    ),
    captionHint: text,
  }
}
