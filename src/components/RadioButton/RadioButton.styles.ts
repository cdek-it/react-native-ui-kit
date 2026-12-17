import { StyleSheet } from 'react-native-unistyles'

interface RadioStyleParams {
  checked: boolean
  pressed: boolean
  disabled: boolean
}

export const styles = StyleSheet.create(
  ({ components: { radiobutton }, semantic, fonts }) => ({
    root: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      alignSelf: 'flex-start',
      flexShrink: 1,
      gap: semantic.dimension.space[200],
    },
    circle: ({
      checked,
      pressed,
      disabled,
      danger,
    }: RadioStyleParams & { danger: boolean }) => {
      let borderColor = checked
        ? radiobutton.root.checkedBorderColor
        : radiobutton.root.borderColor

      if (disabled) {
        borderColor = checked
          ? radiobutton.root.checkedDisabledBorderColor
          : radiobutton.root.borderColor
      } else if (danger) {
        borderColor = radiobutton.root.invalidBorderColor
      } else if (pressed) {
        borderColor = checked
          ? radiobutton.root.checkedHoverBorderColor
          : radiobutton.root.hoverBorderColor
      }

      let backgroundColor = radiobutton.root.background

      if (disabled) {
        backgroundColor = radiobutton.root.disabledBackground
      } else if (checked && pressed) {
        backgroundColor = radiobutton.root.checkedHoverBackground
      } else if (checked) {
        backgroundColor = radiobutton.root.checkedBackground
      }

      return {
        width: radiobutton.root.width,
        height: radiobutton.root.height,
        flexShrink: 0,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: semantic.dimension.borderRadius.max,
        borderWidth: semantic.dimension.borderWidth[100],
        borderColor,
        backgroundColor,
        transitionProperty: ['borderColor', 'backgroundColor'],
        transitionDuration: radiobutton.root.transitionDuration,
      }
    },
    center: ({ checked, pressed, disabled }: RadioStyleParams) => {
      let backgroundColor = radiobutton.icon.checkedColor

      if (disabled) {
        backgroundColor = radiobutton.icon.disabledColor
      } else if (pressed) {
        backgroundColor = radiobutton.icon.checkedHoverColor
      }

      return {
        width: radiobutton.icon.size,
        height: radiobutton.icon.size,
        borderRadius: semantic.dimension.borderRadius.max,
        opacity: checked ? 1 : 0,
        backgroundColor,
        transitionProperty: ['opacity', 'backgroundColor'],
        transitionDuration: radiobutton.root.transitionDuration,
      }
    },
    dangerRing: {
      position: 'absolute',
      inset:
        -radiobutton.root.focusRing.width - semantic.dimension.borderWidth[100],
      borderRadius: semantic.dimension.borderRadius.max,
      borderWidth: radiobutton.root.focusRing.width,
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
