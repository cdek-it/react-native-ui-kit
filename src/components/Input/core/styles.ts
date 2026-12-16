import { Platform, type TextStyle, type ViewStyle } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import type { InputTextSize, InputVisualVariant } from './types'

const singleLineMinHeight = (
  lineHeight: number,
  paddingY: number,
  scale: number,
  overrides?: TextStyle
) => {
  if (overrides?.height !== undefined) return undefined

  const padding = overrides?.paddingVertical ?? overrides?.padding
  const top = overrides?.paddingTop ?? padding
  const bottom = overrides?.paddingBottom ?? padding
  const line = Math.max(
    lineHeight,
    overrides?.lineHeight ?? 0,
    overrides?.fontSize ?? 0
  )

  return (
    line * Math.max(1, scale) +
    (typeof top === 'number' ? top : paddingY) +
    (typeof bottom === 'number' ? bottom : paddingY)
  )
}

// В строке с overflow: 'scroll' Yoga измеряет текст без ограничения шириной поля.
export const placeholderViewport: ViewStyle = {
  flexDirection: 'row',
  overflow: 'scroll',
}

export const placeholderStyles = StyleSheet.create({
  track: { flexGrow: 1, flexShrink: 0 },
})

export const styles = StyleSheet.create(({ components, semantic, fonts }) => ({
  root: { gap: semantic.dimension.space[100] },
  frame: {
    flexDirection: 'row',
    alignItems: 'stretch',
    borderWidth: components.inputtext.extend.borderWidth,
    borderRadius: components.inputtext.root.borderRadius,
    borderColor: components.inputtext.root.borderColor,
    backgroundColor: components.inputtext.root.background,
  },
  floatingFrame: {
    minHeight: semantic.dimension.size[1300],
    borderRadius: semantic.dimension.borderRadius[400],
  },
  filled: { backgroundColor: components.inputtext.root.filledBackground },
  filledFocused: {
    backgroundColor: components.inputtext.root.filledFocusBackground,
  },
  focused: {
    borderColor: components.inputtext.root.focusBorderColor,
    outlineWidth: components.inputtext.root.focusRing.width,
    outlineColor: components.inputtext.root.focusRing.color,
  },
  // Обрезка на отдельном View сохраняет first responder при смене outline на iOS.
  frameClip: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'stretch',
    overflow: 'hidden',
    borderRadius:
      components.inputtext.root.borderRadius -
      components.inputtext.extend.borderWidth,
  },
  floatingFrameClip: {
    borderRadius:
      semantic.dimension.borderRadius[400] -
      components.inputtext.extend.borderWidth,
  },
  danger: { borderColor: components.inputtext.root.invalidBorderColor },
  dangerFocused: {
    outlineColor: components.inputtext.extend.invalidFocusRing.color,
  },
  readOnly: { backgroundColor: components.inputtext.extend.readonlyBackground },
  disabled: { backgroundColor: components.inputtext.root.disabledBackground },
  disabledText: { color: components.inputtext.root.disabledColor },
  control: { flex: 1, minWidth: 0, flexDirection: 'row' },
  inputContainer: { flex: 1, minWidth: 0, justifyContent: 'center' },
  floatingInputContainer: { alignSelf: 'center' },
  placeholder: { position: 'absolute', left: 0, right: 0 },
  scrollingPlaceholder: {
    paddingHorizontal: semantic.dimension.space.none,
    paddingLeft: semantic.dimension.space.none,
    paddingRight: semantic.dimension.space.none,
  },
  placeholderText: { color: components.inputtext.root.placeholderColor },
  dangerPlaceholder: {
    color: components.inputtext.root.invalidPlaceholderColor,
  },
  hidden: { opacity: 0 },
  input: {
    fontFamily: fonts.fontFamily.base,
    color: components.inputtext.root.color,
    includeFontPadding: false,
    verticalAlign: 'middle',
    padding: semantic.dimension.space.none,
  },
  inputWithActions: { paddingRight: semantic.dimension.space.none },
  regularInput: (
    size: InputTextSize,
    isStandalone: boolean,
    input?: { singleLine: boolean; fontScale: number; overrides?: TextStyle }
  ) => {
    const root = components.inputtext.root
    const field = components.inputtext.extend.standalone
    const metrics = {
      small: root.sm,
      base: {
        fontSize: fonts.fontSize[300],
        paddingX: root.paddingX,
        paddingY: root.paddingY,
      },
      large: root.lg,
      xlarge: components.inputtext.extend.extXlg,
    }[size]

    const lineHeight = field.lineHeight[size]
    const centerNatively =
      input?.singleLine &&
      input.overrides?.paddingTop === undefined &&
      input.overrides?.paddingBottom === undefined

    return {
      fontSize:
        isStandalone && size !== 'small' ? field.fontSize : metrics.fontSize,
      // На iOS lineHeight сдвигает текст относительно курсора в однострочном TextInput.
      minHeight: input?.singleLine
        ? singleLineMinHeight(
            lineHeight,
            metrics.paddingY,
            input.fontScale,
            input.overrides
          )
        : undefined,
      lineHeight: !input?.singleLine && isStandalone ? lineHeight : undefined,
      paddingHorizontal: isStandalone ? field.paddingX : metrics.paddingX,
      // При одностороннем отступе у текста и подсказки должен совпадать и второй отступ.
      paddingVertical: centerNatively ? 0 : metrics.paddingY,
    }
  },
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

export const actionStyles = StyleSheet.create(({ components, semantic }) => {
  const gap = semantic.dimension.space[100]
  const iconSizes = {
    small: semantic.dimension.size[400],
    base: components.inputtext.extend.iconSize,
    large: semantic.dimension.size[500],
    xlarge: semantic.dimension.size[600],
    floating: semantic.dimension.size[450],
  }

  return {
    container: (paddingRight: number) => ({
      flexDirection: 'row',
      alignItems: 'stretch',
      paddingLeft: gap,
      paddingRight,
      gap,
    }),
    button: { justifyContent: 'center', alignItems: 'center' },
    icon: (variant: InputVisualVariant = 'base') => ({
      width: iconSizes[variant],
      height: iconSizes[variant],
    }),
  }
})
