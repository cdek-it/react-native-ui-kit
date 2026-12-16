import { StyleSheet } from 'react-native-unistyles'

interface BoxStyleParams {
  filled: boolean
  pressed: boolean
  disabled: boolean
  danger: boolean
}

export const styles = StyleSheet.create(
  ({ components: { checkbox }, semantic, fonts }) => ({
    root: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      alignSelf: 'flex-start',
      flexShrink: 1,
      gap: semantic.dimension.space[350],
    },
    box: ({ filled, pressed, disabled, danger }: BoxStyleParams) => {
      let borderColor = filled
        ? checkbox.root.checkedBorderColor
        : checkbox.root.borderColor

      if (disabled) {
        borderColor = checkbox.root.checkedDisabledBorderColor
      } else if (danger) {
        borderColor = checkbox.root.invalidBorderColor
      } else if (pressed) {
        borderColor = filled
          ? checkbox.root.checkedHoverBorderColor
          : checkbox.root.hoverBorderColor
      }

      let backgroundColor = checkbox.root.filledBackground

      if (disabled) {
        backgroundColor = checkbox.root.disabledBackground
      } else if (filled && pressed) {
        backgroundColor = checkbox.root.checkedHoverBackground
      } else if (filled) {
        backgroundColor = checkbox.root.checkedBackground
      }

      return {
        width: checkbox.root.width,
        height: checkbox.root.height,
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: checkbox.root.borderRadius,
        borderWidth: checkbox.root.extend.borderWidth,
        borderColor,
        backgroundColor,
      }
    },
    dangerRing: {
      position: 'absolute',
      inset: -checkbox.root.focusRing.width - checkbox.root.extend.borderWidth,
      borderRadius: checkbox.root.borderRadius + checkbox.root.focusRing.width,
      borderWidth: checkbox.root.focusRing.width,
      borderColor: semantic.colorScheme.color.border.status.danger.focus,
    },
    content: {
      flexShrink: 1,
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: semantic.dimension.space[50],
    },
    label: {
      fontSize: fonts.fontSize[200],
      lineHeight: fonts.lineHeight[400],
      letterSpacing: fonts.letterSpacing[500],
      color: semantic.colorScheme.color.fg.default,
    },
  })
)
