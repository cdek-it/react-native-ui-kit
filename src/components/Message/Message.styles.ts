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
    }),
    content: {
      // В Figma обводка внутренняя и не увеличивает отступ содержимого.
      padding: message.content.padding - message.root.borderWidth,
      gap: message.content.gap,
    },
    titleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: space[400],
    },
    heading: { flex: 1, flexDirection: 'row', gap: space[200] },
    titleTextContainer: {
      flex: 1,
      paddingTop: space[150],
      gap: message.extend.extText.gap,
    },
    indent: { paddingStart: message.icon.containerSize + space[200] },
    footer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: message.extend.extText.gap,
    },
    icon: {
      width: message.icon.containerSize,
      height: message.icon.containerSize,
      alignItems: 'center',
      justifyContent: 'center',
    },
    image: {
      width: message.icon.containerSize,
      height: message.icon.containerSize,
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
