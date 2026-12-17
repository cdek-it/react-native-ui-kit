import type { ReactNode } from 'react'
import type { AccessibilityProps, ViewProps } from 'react-native'

import type { SvgSource } from '../../utils/SvgUniversal'

declare const toastId: unique symbol
/** Идентификатор одного показа. У разных контроллеров ID не совпадают. */
export type ToastId = string & { readonly [toastId]: true }
export type ToastPosition = 'top' | 'bottom'
export type ToastSeverity = 'info' | 'success' | 'warning' | 'danger'
export type ToastDismissReason =
  | 'timeout'
  | 'close'
  | 'swipe'
  | 'programmatic'
  | 'overflow'

interface ToastContent extends AccessibilityProps, Pick<ViewProps, 'testID'> {
  /** Заголовок. Если смысл задан только в body, укажите accessibilityLabel для озвучивания. */
  title: string
  /** Дополнительная строка под заголовком. */
  caption?: string
  /** Статус определяет цвет и иконку. По умолчанию info. */
  severity?: ToastSeverity
  /** Дополнительное содержимое под подписью. */
  body?: ReactNode
  /** Действия приложения. Закрывайте Toast из обработчика явно. */
  footer?: ReactNode
  /** Доступное имя крестика. По умолчанию «Закрыть». */
  closeAccessibilityLabel?: string
}

interface CustomIcon {
  /** Своя иконка вместо стандартной. */
  Icon?: SvgSource
}

/** Карточка без автоматического закрытия. */
export type ToastProps = ToastContent & {
  /** Показывает крестик. Родитель самостоятельно убирает карточку. */
  onClose?: () => void
} & (
    | (CustomIcon & { remainingMs?: never })
    | {
        Icon?: never
        /** Отображает переданный остаток в миллисекундах вместо иконки. */
        remainingMs: number
      }
  )

/** Параметры одного показа через контроллер. */
export type ToastOptions = ToastContent & {
  /** Независимая верхняя (по умолчанию) или нижняя стопка. */
  position?: ToastPosition
  /** Активное время на переднем плане в мс. По умолчанию 5000. */
  duration?: number
  /** Повторный ключ возвращает прежний ID без перезапуска, в том числе в другой позиции. */
  dedupeKey?: string
  /** high защищает от вытеснения обычными сообщениями. По умолчанию normal. */
  priority?: 'normal' | 'high'
  /** Видимость крестика, по умолчанию true. Свайп остаётся доступен. */
  closable?: boolean
  /** Вызывается один раз при закрытии или вытеснении, до завершения анимации. */
  onDismiss?: (reason: ToastDismissReason) => void
} & (
    | (CustomIcon & { showTimer?: false })
    | {
        Icon?: never
        /** Показывать обратный отсчёт вместо иконки. По умолчанию false. */
        showTimer: true
      }
  )

export interface ToastControllerOptions {
  /** Лимит записей на позицию, включая переднюю. По умолчанию 5. */
  maxStored?: number
}

export interface ToastController {
  /** Возвращает ID или null, если для обычного сообщения нет места из-за приоритетных. */
  show: (options: ToastOptions) => ToastId | null
  /** Закрывает в том числе скрытый Toast. Возвращает true только при первом успешном закрытии. */
  dismiss: (id: ToastId) => boolean
}

export interface ToastProviderProps {
  children: ReactNode
  /** Стабильный результат createToast для вызовов вне React. По умолчанию создаётся локальный. */
  controller?: ToastController
  /** Число слоёв вместе с передним. По умолчанию 4. Не меняет лимит хранения. */
  maxVisible?: 1 | 2 | 3 | 4
}
