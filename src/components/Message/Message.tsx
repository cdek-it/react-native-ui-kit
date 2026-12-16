import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
} from '@tabler/icons-react-native'
import { Children, isValidElement, memo, type ReactNode } from 'react'
import {
  type AccessibilityProps,
  type StyleProp,
  View,
  type ViewProps,
  type ViewStyle,
} from 'react-native'

import { type SvgSource, SvgUniversal } from '../../utils/SvgUniversal'
import { Body, Caption } from '../Typography'

import { styles } from './Message.styles'
import { type MessageSeverity, severityKey } from './constants'
import { MessageCloseButton } from './internal/MessageCloseButton'
import { Timer } from './internal/Timer'
import { TestId } from './testIds'

export interface MessageProps
  extends AccessibilityProps, Pick<ViewProps, 'testID'> {
  /** Заголовок */
  title: string
  /** Произвольное содержимое тела компонента */
  body?: ReactNode
  /** Подпись под заголовком */
  caption?: string
  /** Действия под содержимым. Кнопки переносятся на следующую строку */
  footer?: ReactNode

  /**
   * Обработчик нажатия на кнопку закрытия.
   * Кнопка не отображается, если обработчик не передан.
   */
  onClose?: () => void

  /** Доступное имя крестика, по умолчанию «Закрыть» */
  closeAccessibilityLabel?: string
  /** Обработчик истечения таймера. Вызывается однократно после окончания отсчёта. Сообщение остаётся видимым */
  onTimerFinish?: () => void

  /**
   * Выбор варианта стиля компонента
   * @default 'info'
   */
  severity?: MessageSeverity

  /** Дополнительная стилизация для контейнера компонента */
  style?: StyleProp<ViewStyle>
  /** Положительная длительность в секундах. Таймер заменяет иконку, 0 выключает отсчёт */
  timerValue?: number

  /** SVG вместо штатной иконки статуса. */
  Icon?: SvgSource

  /**
   * Признак скрытия иконки пользовательской или дефолтной. Не скрывает работающий таймер
   * @default false
   */
  hiddenIcon?: boolean
}

const icons = {
  secondary: IconInfoCircle,
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  danger: IconAlertCircle,
}

const decorativeProps = {
  accessible: false,
  accessibilityElementsHidden: true,
  importantForAccessibility: 'no-hide-descendants',
} as const

const hasContent = (node: ReactNode) =>
  isValidElement(node) || Children.toArray(node).length > 0

/**
 * Встроенное сообщение со статусом и независимыми действиями.
 * Объявление сообщения обеспечивает потребитель.
 * @see https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/Extra-UI-Kit--DS---alpha-?node-id=27790-162524
 */
export const Message = memo<MessageProps>(
  ({
    title,
    body,
    caption,
    footer,
    onClose,
    closeAccessibilityLabel,
    onTimerFinish,
    severity = 'info',
    hiddenIcon = false,
    style,
    testID,
    timerValue,
    Icon = icons[severity],
    ...rest
  }) => {
    const hasTimer = timerValue !== undefined && timerValue > 0
    const indent = (hasTimer || !hiddenIcon) && styles.indent

    return (
      <View
        style={[styles.container(severity), style]}
        testID={testID || TestId.Container}
        {...rest}
      >
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View style={styles.heading}>
              {hasTimer ? (
                <Timer
                  countFrom={timerValue}
                  severity={severity}
                  onFinish={onTimerFinish}
                />
              ) : hiddenIcon ? null : (
                <View
                  {...decorativeProps}
                  style={styles.icon}
                  testID={TestId.Icon}
                >
                  <SvgUniversal
                    source={Icon}
                    uniProps={({ components }) => ({
                      width: components.message.icon.size,
                      height: components.message.icon.size,
                      color:
                        components.message.colorScheme[severityKey[severity]]
                          .iconColor,
                    })}
                  />
                </View>
              )}
              <View style={styles.titleTextContainer}>
                <Body
                  size='lg'
                  style={styles.title(severity)}
                  testID={TestId.Title}
                  weight='bold'
                >
                  {title}
                </Body>
                {caption ? (
                  <Caption
                    style={styles.caption(severity)}
                    testID={TestId.Caption}
                  >
                    {caption}
                  </Caption>
                ) : null}
              </View>
            </View>
            {onClose ? (
              <MessageCloseButton
                closeAccessibilityLabel={closeAccessibilityLabel}
                severity={severity}
                onClose={onClose}
              />
            ) : null}
          </View>
          {hasContent(body) ? (
            <View style={indent} testID={TestId.Body}>
              {body}
            </View>
          ) : null}
          {hasContent(footer) ? (
            <View style={[styles.footer, indent]}>{footer}</View>
          ) : null}
        </View>
      </View>
    )
  }
)
