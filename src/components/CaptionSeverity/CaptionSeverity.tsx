import {
  IconAlertCircle,
  IconInfoCircle,
  IconCircleCheck,
  IconAlertTriangle,
  IconCircleX,
} from '@tabler/icons-react-native'
import type { ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'

import { StyleSheet } from 'react-native-unistyles'

import { useMakeTestId } from '../../hooks/useMakeTestId'
import { SvgUniversal, type SvgSource } from '../../utils/SvgUniversal'
import { Caption } from '../Typography/Caption'

export interface CaptionSeverityProps extends ViewProps {
  /** Содержимое подписи */
  readonly children: ReactNode
  /**
   * Оформление подписи и стандартная иконка
   * @default 'base'
   */
  readonly variant?: 'base' | 'success' | 'warning' | 'danger' | 'info'
  /**
   * Показывает стандартную или переданную SVG-иконку
   * @default false
   */
  readonly showIcon?: boolean
  /** Переопределяет стандартную иконку выбранного variant */
  readonly Icon?: SvgSource
  /** @default 'CaptionSeverity' */
  readonly testID?: string
}

const icons = {
  base: IconAlertCircle,
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  danger: IconCircleX,
} satisfies Record<NonNullable<CaptionSeverityProps['variant']>, SvgSource>

const CaptionSeverityContent = ({
  children,
  variant = 'base',
  showIcon = false,
  Icon,
  testID = 'CaptionSeverity',
  style,
  ...props
}: Omit<CaptionSeverityProps, 'variant'> & {
  readonly variant?: CaptionSeverityProps['variant'] | 'muted'
}) => {
  const { makeTestId } = useMakeTestId(testID)

  return (
    <View
      accessible
      accessibilityRole='text'
      {...props}
      style={[styles.row, style]}
      testID={testID}
    >
      {showIcon ? (
        <SvgUniversal
          accessible={false}
          source={Icon ?? icons[variant === 'muted' ? 'base' : variant]}
          style={styles.icon}
          testID={makeTestId('Icon')}
          uniProps={({ semantic }) => ({
            width: semantic.dimension.size[400],
            height: semantic.dimension.size[400],
            color:
              variant === 'base'
                ? semantic.colorScheme.color.fg.default
                : variant === 'muted'
                  ? semantic.colorScheme.color.fg.muted
                  : semantic.colorScheme.color.fg.status[variant].default,
          })}
        />
      ) : null}
      <Caption accessible={false} style={[styles.text, styles[variant]]}>
        {children}
      </Caption>
    </View>
  )
}

/**
 * Подпись с вариантом оформления и необязательной иконкой
 *
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/?node-id=25178-77704
 */
export const CaptionSeverity = (props: CaptionSeverityProps) => (
  <CaptionSeverityContent {...props} />
)

export const ControlCaption = ({ children }: { readonly children: string }) => (
  <CaptionSeverityContent showIcon accessible={false} variant='muted'>
    {children}
  </CaptionSeverityContent>
)

const styles = StyleSheet.create(({ semantic, fonts }, rt) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: semantic.dimension.space[50],
  },
  icon: {
    marginTop:
      (fonts.lineHeight[300] * rt.fontScale - semantic.dimension.size[400]) / 2,
  },
  text: { flexShrink: 1, lineHeight: fonts.lineHeight[300] },
  base: { color: semantic.colorScheme.color.fg.default },
  muted: { color: semantic.colorScheme.color.fg.muted },
  success: { color: semantic.colorScheme.color.fg.status.success.default },
  warning: { color: semantic.colorScheme.color.fg.status.warning.default },
  danger: { color: semantic.colorScheme.color.fg.status.danger.default },
  info: { color: semantic.colorScheme.color.fg.status.info.default },
}))
