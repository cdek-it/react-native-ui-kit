import type { TextStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import type { ToastSeverity } from './types'

const colorKey = {
  info: 'info',
  warning: 'warn',
  danger: 'error',
  success: 'success',
} as const
export const accentKey = {
  info: 'extInfo',
  warning: 'extWarn',
  danger: 'extError',
  success: 'extSuccess',
} as const

export const styles = StyleSheet.create(
  ({
    components: { toast },
    semantic: {
      dimension: { space },
    },
    fonts,
  }) => ({
    card: (severity: ToastSeverity) => ({
      borderRadius: toast.root.borderRadius,
      backgroundColor: toast.colorScheme[colorKey[severity]].background,
      borderWidth: toast.root.borderWidth,
      borderColor: toast.colorScheme[colorKey[severity]].borderColor,
      boxShadow: toast.colorScheme[colorKey[severity]].shadow,
      padding: toast.content.padding - toast.root.borderWidth,
      gap: toast.content.gap,
    }),
    row: { flexDirection: 'row', alignItems: 'flex-start', gap: space[200] },
    media: {
      width: toast.icon.size,
      height: toast.icon.size,
      alignItems: 'center',
      justifyContent: 'center',
    },
    counter: (severity: ToastSeverity) => ({
      width: toast.icon.size,
      height: toast.icon.size,
      borderRadius: toast.icon.size / 2,
      borderWidth: toast.root.borderWidth,
      borderColor: toast.extend[accentKey[severity]].color,
      alignItems: 'center',
      justifyContent: 'center',
    }),
    digit: (severity: ToastSeverity) => ({
      color: toast.extend[accentKey[severity]].color,
    }),
    text: { flex: 1, paddingTop: space[150], gap: toast.text.gap },
    title: (severity: ToastSeverity) => ({
      color: toast.extend[accentKey[severity]].caption.color,
      fontSize: toast.summary.fontSize,
      fontWeight: toast.summary.fontWeight as TextStyle['fontWeight'],
      lineHeight: fonts.lineHeight[400],
    }),
    caption: (severity: ToastSeverity) => ({
      color: toast.extend[accentKey[severity]].caption.color,
      fontSize: toast.detail.fontSize,
      fontWeight: toast.detail.fontWeight as TextStyle['fontWeight'],
      lineHeight: fonts.lineHeight[300],
    }),
    indent: { paddingStart: toast.icon.size + space[200] },
    footer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: space[200],
    },
    close: (severity: ToastSeverity) => ({
      width: toast.closeButton.width,
      height: toast.closeButton.height,
      borderRadius: toast.closeButton.borderRadius,
      borderWidth: toast.extend.extCloseButton.width,
      borderColor: toast.extend[accentKey[severity]].closeButton.borderColor,
      alignItems: 'center',
      justifyContent: 'center',
    }),
    pressed: (severity: ToastSeverity) => ({
      backgroundColor:
        toast.colorScheme[colorKey[severity]].closeButton.hoverBackground,
    }),
    focused: (severity: ToastSeverity) => ({
      boxShadow: [
        {
          offsetX: 0,
          offsetY: 0,
          spreadDistance: toast.closeButton.focusRing.width,
          color:
            toast.colorScheme[colorKey[severity]].closeButton.focusRing.color,
        },
      ],
    }),
  })
)
