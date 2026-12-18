import type { ReactNode } from 'react'
import type { ViewProps } from 'react-native'

import type { SvgSource } from '../../utils/SvgUniversal'

export type TabItemData = Pick<ViewProps, 'testID'> & {
  /** Стабильный уникальный ключ вкладки */
  key: string

  /** Подпись и доступное имя вкладки */
  label: string

  /** Блокирует выбор этой вкладки. Текущий activeIndex сохраняется. По умолчанию false */
  disabled?: boolean

  /** SVG-иконка */
  Icon?: SvgSource

  /** Неинтерактивное содержимое. Важную для скринридера информацию включите в accessibilityLabel */
  badge?: ReactNode

  /** Доступное имя вместо label, например с количеством из badge. Видимую подпись не меняет */
  accessibilityLabel?: string
}

export interface TabWidth {
  content: number
  badge: number
}

export type OnTabMeasure = (
  key: string,
  part: keyof TabWidth,
  width: number
) => void
