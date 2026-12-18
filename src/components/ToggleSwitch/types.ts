import type { ReactElement } from 'react'
import type { PressableProps } from 'react-native'

import type { CaptionSeverity, CaptionSeverityProps } from '../CaptionSeverity'

export interface ToggleSwitchProps extends Omit<
  PressableProps,
  'children' | 'accessible' | 'accessibilityRole' | 'role' | 'aria-checked'
> {
  /** Текущее значение. Меняется только при обновлении prop */
  checked: boolean
  /**
   * Блокирует нажатия
   * @default false
   */
  disabled?: boolean
  /**
   * Показывает индикатор напротив бегунка и блокирует нажатия на всю строку.
   * При сохранении на сервере обновляйте checked только после успешного ответа.
   * @default false
   */
  loading?: boolean
  /**
   * Сообщает ожидаемое следующее значение после нажатия
   * Компонент не меняет checked самостоятельно и не ожидает результат callback
   */
  onCheckedChange?: (checked: boolean) => void
  /**
   * Отрисовка danger состояния
   * @default false
   */
  danger?: boolean
  /**
   * Текст справа от переключателя
   * Попадает в accessibilityLabel по умолчанию
   */
  label?: string
  /**
   * Подпись под label. Отображается при заданном label.
   * Строка отображается серым текстом со стандартной иконкой.
   * Для своего оформления передайте {@link CaptionSeverity}.
   * Строка становится подсказкой. Для элемента можно задать accessibilityHint.
   */
  caption?: string | ReactElement<CaptionSeverityProps, typeof CaptionSeverity>
}
