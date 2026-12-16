import { IconX } from '@tabler/icons-react-native'
import { useState } from 'react'
import { Pressable } from 'react-native'
import { useUnistyles } from 'react-native-unistyles'

import { SvgUniversal } from '../../../utils/SvgUniversal'

import type { MessageProps } from '../Message'
import { styles } from '../Message.styles'
import { type MessageSeverity, severityKey } from '../constants'
import { TestId } from '../testIds'

import { MESSAGE_CLOSE_ACCESSIBILITY_LABEL } from './strings'

interface MessageCloseButtonProps extends Pick<
  MessageProps,
  'closeAccessibilityLabel'
> {
  readonly onClose: () => void
  readonly severity: MessageSeverity
}

export const MessageCloseButton = ({
  onClose,
  closeAccessibilityLabel,
  severity,
}: MessageCloseButtonProps) => {
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { theme } = useUnistyles()

  return (
    <Pressable
      accessibilityLabel={
        closeAccessibilityLabel || MESSAGE_CLOSE_ACCESSIBILITY_LABEL
      }
      accessibilityRole='button'
      hitSlop={theme.components.message.closeButton.hitSlop}
      style={({ pressed }) => [
        styles.closeButton(severity),
        focused && styles.closeFocused(severity),
        (pressed || hovered) && styles.closePressed(severity),
      ]}
      testID={TestId.CloseButton}
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={() => onClose()}
    >
      <SvgUniversal
        accessible={false}
        source={IconX}
        uniProps={({ components }) => ({
          width: components.message.closeIcon.size,
          height: components.message.closeIcon.size,
          color:
            components.message.colorScheme[severityKey[severity]].closeButton
              .color,
        })}
      />
    </Pressable>
  )
}
