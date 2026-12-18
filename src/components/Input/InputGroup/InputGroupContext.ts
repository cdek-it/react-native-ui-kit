import { createContext } from 'react'

import type { InputGroupProps } from './types'

type InputGroupContextValue = Pick<
  InputGroupProps,
  'disabled' | 'size' | 'state'
> & { position: 'left' | 'right' }

export const InputGroupContext = createContext<InputGroupContextValue | null>(
  null
)
