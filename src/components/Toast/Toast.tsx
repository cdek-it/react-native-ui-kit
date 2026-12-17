import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
  IconX,
} from '@tabler/icons-react-native'
import { Children, useState } from 'react'
import { Pressable, View } from 'react-native'

import { SvgUniversal } from '../../utils/SvgUniversal'
import { Body, Caption } from '../Typography'

import { styles, accentKey } from './Toast.styles'
import { TOAST_CLOSE_ACCESSIBILITY_LABEL } from './internal/strings'
import type { ToastProps, ToastSeverity } from './types'

const icons = {
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  danger: IconAlertCircle,
}

const CloseButton = ({
  severity,
  label,
  onClose,
}: {
  readonly severity: ToastSeverity
  readonly label: string
  readonly onClose: () => void
}) => {
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)

  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole='button'
      style={({ pressed }) => [
        styles.close(severity),
        (pressed || hovered) && styles.pressed(severity),
        focused && styles.focused(severity),
      ]}
      onBlur={() => setFocused(false)}
      onFocus={() => setFocused(true)}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={() => onClose()}
    >
      <SvgUniversal
        accessible={false}
        source={IconX}
        uniProps={({ components: { toast } }) => ({
          width: toast.closeIcon.size,
          height: toast.closeIcon.size,
          color: toast.extend[accentKey[severity]].closeButton.color,
        })}
      />
    </Pressable>
  )
}

/**
 * Карточка уведомления. Родитель управляет видимостью и остатком времени.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=27697-170415
 */
export const Toast = ({
  title,
  caption,
  severity = 'info',
  body,
  footer,
  Icon = icons[severity],
  remainingMs,
  onClose,
  closeAccessibilityLabel = TOAST_CLOSE_ACCESSIBILITY_LABEL,
  ...accessibility
}: ToastProps) => {
  return (
    <View style={styles.card(severity)} {...accessibility}>
      <View style={styles.row}>
        <View
          accessibilityElementsHidden
          accessible={false}
          importantForAccessibility='no-hide-descendants'
          style={styles.media}
        >
          {remainingMs === undefined ? (
            <SvgUniversal
              source={Icon}
              uniProps={({ components: { toast } }) => ({
                width: toast.icon.size,
                height: toast.icon.size,
                color: toast.extend[accentKey[severity]].color,
              })}
            />
          ) : (
            <View style={styles.counter(severity)}>
              <Body
                adjustsFontSizeToFit
                numberOfLines={1}
                style={styles.digit(severity)}
                weight='bold'
              >
                {Math.ceil(remainingMs / 1000)}
              </Body>
            </View>
          )}
        </View>
        <View style={styles.text}>
          <Body size='lg' style={styles.title(severity)} weight='bold'>
            {title}
          </Body>
          {caption ? (
            <Caption style={styles.caption(severity)}>{caption}</Caption>
          ) : null}
        </View>
        {onClose ? (
          <CloseButton
            label={closeAccessibilityLabel}
            severity={severity}
            onClose={onClose}
          />
        ) : null}
      </View>
      {Children.toArray(body).length > 0 ? (
        <View style={styles.indent}>{body}</View>
      ) : null}
      {Children.toArray(footer).length > 0 ? (
        <View style={[styles.indent, styles.footer]}>{footer}</View>
      ) : null}
    </View>
  )
}
