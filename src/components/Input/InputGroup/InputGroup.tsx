import { memo, useMemo, type ReactNode } from 'react'

import { InputField } from '../core/InputField'

import { InputGroupAddon } from './InputGroupAddon'
import { InputGroupContext } from './InputGroupContext'
import type { InputGroupProps } from './types'

export type { InputGroupProps } from './types'

const addonContent = (node: ReactNode) => {
  if (node === '') return null

  return typeof node === 'string' || typeof node === 'number' ? (
    <InputGroupAddon>{node}</InputGroupAddon>
  ) : (
    node
  )
}

/**
 * Поле ввода с дополнениями по краям
 *
 * @see InputGroupProps
 * @link https://www.figma.com/design/Q1BWgZ7zoV5UzlBOnjW0cM/?node-id=437-3505
 */
export const InputGroup = memo<InputGroupProps>(
  ({ leftAddon, rightAddon, ...props }) => {
    const { disabled, size, state } = props
    const leftContext = useMemo(
      () => ({ disabled, size, state, position: 'left' as const }),
      [disabled, size, state]
    )
    const rightContext = useMemo(
      () => ({ disabled, size, state, position: 'right' as const }),
      [disabled, size, state]
    )

    return (
      <InputField
        testID='InputGroup'
        {...props}
        leftAddon={
          <InputGroupContext.Provider value={leftContext}>
            {addonContent(leftAddon)}
          </InputGroupContext.Provider>
        }
        rightAddon={
          <InputGroupContext.Provider value={rightContext}>
            {addonContent(rightAddon)}
          </InputGroupContext.Provider>
        }
      />
    )
  }
)
