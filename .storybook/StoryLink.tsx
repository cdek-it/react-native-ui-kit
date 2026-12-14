import { Text } from 'react-native'
import { SET_CURRENT_STORY } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'

import { Body } from '../src/components/Typography'

import { overviewStyles } from './overviewPreset'

const storyIds = {
  Anchor: 'typography-anchor--anchor',
  Badge: 'misc-badge--overview',
  Body: 'typography-body--body',
  Button: 'button-button--overview',
  ButtonSeverity: 'button-buttonseverity--overview',
  Caption: 'typography-caption--caption',
  CaptionSeverity: 'typography-captionseverity--overview',
  Checkbox: 'form-checkbox--overview',
  Dialog: 'overlay-dialog--overview',
  InputGroup: 'form-input-inputgroup--overview',
  InputText: 'form-input-inputtext--overview',
  InputTextMasked: 'form-input-input-text-with-mask--overview',
  Password: 'form-input-password--overview',
  RadioButton: 'form-radiobutton--overview',
  SelectButton: 'form-selectbutton--overview',
  Service: 'typography-service--service',
  Subtitle: 'typography-subtitle--subtitle',
  Tag: 'misc-tag--overview',
  Title: 'typography-title--title',
  ToggleButton: 'form-togglebutton--overview',
  ToggleSwitch: 'form-toggleswitch--overview',
  Tooltip: 'overlay-tooltip--overview',
}

export type StoryName = keyof typeof storyIds

interface StoryLinkProps {
  readonly to: StoryName
  readonly label?: string
  readonly isStandalone?: boolean
}

export const StoryLink = ({ to, label = to, isStandalone }: StoryLinkProps) => {
  const text = `${label}\u00a0→`
  const linkProps = {
    accessibilityLabel: label,
    accessibilityRole: 'link' as const,
    style: overviewStyles.link,
    onPress: () =>
      addons.getChannel().emit(SET_CURRENT_STORY, { storyId: storyIds[to] }),
  }

  return isStandalone ? (
    <Body size='base' {...linkProps}>
      {text}
    </Body>
  ) : (
    <Text {...linkProps}>{text}</Text>
  )
}
