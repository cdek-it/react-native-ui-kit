import type { TextStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { type MessageSeverity, severityKey } from './constants'

export const styles = StyleSheet.create(
  ({
    components: { message },
    fonts,
    semantic: {
      dimension: { space },
    },
  }) => ({
    container: (severity: MessageSeverity) => ({
      borderRadius: message.root.borderRadius,
      borderWidth: message.root.borderWidth,
      borderColor: message.colorScheme[severityKey[severity]].borderColor,
      backgroundColor: message.colorScheme[severityKey[severity]].background,
      overflow: 'hidden',
    }),
    accent: (severity: MessageSeverity) => ({
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      width: message.extend.extAccentLine.width - message.root.borderWidth,
      backgroundColor: message.colorScheme[severityKey[severity]].iconColor,
    }),
    content: {
      flexGrow: 1,
      // В Figma обводка внутренняя и не увеличивает отступ содержимого.
      padding: message.content.padding - message.root.borderWidth,
      gap: message.content.gap,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: message.content.gap,
    },
    titleTextContainer: {
      flex: 1,
      minWidth: 0,
      alignSelf: 'stretch',
      justifyContent: 'center',
      gap: message.extend.extText.gap,
    },
    footer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: space[200],
    },
    icon: {
      width: message.icon.size,
      height: message.icon.size,
      flexShrink: 0,
    },
    title: (severity: MessageSeverity) => ({
      color: message.colorScheme[severityKey[severity]].color,
      fontSize: message.text.fontSize,
      fontWeight: message.text.fontWeight as TextStyle['fontWeight'],
      lineHeight: fonts.lineHeight[400],
      letterSpacing: fonts.letterSpacing[500],
    }),
    caption: (severity: MessageSeverity) => ({
      color: message.colorScheme[severityKey[severity]].color,
      fontSize: message.caption.fontSize,
      fontWeight: message.caption.fontWeight as TextStyle['fontWeight'],
      lineHeight: message.caption.lineHeight,
      letterSpacing: message.caption.letterSpacing,
    }),
    closeButton: (severity: MessageSeverity) => ({
      width: message.closeButton.width,
      height: message.closeButton.height,
      borderRadius: message.closeButton.borderRadius,
      borderWidth: message.extend.extCloseButton.width,
      borderColor:
        message.colorScheme[severityKey[severity]].closeButton.borderColor,
      alignItems: 'center',
      justifyContent: 'center',
    }),
    closePressed: (severity: MessageSeverity) => ({
      backgroundColor:
        message.colorScheme[severityKey[severity]].closeButton.hoverBackground,
    }),
    closeFocused: (severity: MessageSeverity) => ({
      boxShadow: [
        {
          offsetX: 0,
          offsetY: 0,
          spreadDistance: message.closeButton.focusRing.width,
          color:
            message.colorScheme[severityKey[severity]].closeButton.focusRing
              .color,
        },
      ],
    }),
  })
)
