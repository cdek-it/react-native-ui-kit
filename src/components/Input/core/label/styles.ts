import { Platform } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create(({ components, semantic, fonts }) => ({
  floatInput: (singleLine: boolean, fontScale: number) => {
    const scale = Math.max(1, fontScale)
    const paddingTop =
      semantic.dimension.space[300] + fonts.lineHeight[200] * scale
    const paddingBottom =
      components.inputtext.extend.standalone.floatPaddingBottom

    return {
      fontSize: fonts.fontSize[200],
      lineHeight: singleLine ? undefined : fonts.lineHeight[200],
      // Android измеряет пустой TextInput и введённый текст по-разному.
      minHeight:
        singleLine && Platform.OS === 'android'
          ? paddingTop + fonts.lineHeight[400] * scale + paddingBottom
          : undefined,
      paddingHorizontal: semantic.dimension.space[350],
      paddingTop,
      paddingBottom,
    }
  },
  label: (isStandalone: boolean, required = false) => ({
    fontFamily: fonts.fontFamily.base,
    fontSize: required
      ? isStandalone
        ? fonts.fontSize[100]
        : fonts.fontSize[300]
      : fonts.fontSize[200],
    fontWeight: fonts.fontWeight.regular,
    lineHeight: isStandalone ? fonts.lineHeight[200] : fonts.lineHeight[400],
    letterSpacing: fonts.letterSpacing[500],
    color: semantic.colorScheme.color.fg.default,
    flexShrink: 1,
  }),
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[100],
  },
  labelInfo: {
    width: semantic.dimension.size[700],
    height: semantic.dimension.size[700],
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Color/Service/text-danger из Figma соответствует strong-цвету ошибки в обеих темах
  required: { color: semantic.colorScheme.color.border.status.danger.strong },
  floatLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[50],
    position: 'absolute',
    paddingVertical: semantic.dimension.space.none,
  },
  floatText: (isDanger: boolean, isRequired = false) => ({
    fontFamily: fonts.fontFamily.base,
    color:
      isDanger || isRequired
        ? components.floatlabel.root.invalidColor
        : components.floatlabel.root.color,
    includeFontPadding: false,
    flexShrink: 1,
  }),
  floatResting: {
    top: components.floatlabel.root.positionY,
    fontSize: fonts.fontSize[200],
    lineHeight: fonts.lineHeight[400],
  },
  floatReduced: {
    top: semantic.dimension.space[300],
    fontSize: components.floatlabel.root.active.fontSize,
    lineHeight: fonts.lineHeight[200],
  },
  compactLabelInfo: {
    width: semantic.dimension.size[400],
    height: semantic.dimension.size[400],
  },
}))
