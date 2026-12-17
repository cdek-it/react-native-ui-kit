import type {
  ToastController,
  ToastControllerOptions,
  ToastDismissReason,
  ToastId,
  ToastOptions,
  ToastPosition,
} from '../types'

let sequence = 0

export interface Entry {
  id: ToastId
  order: number
  options: ToastOptions
  remaining: number
  announced: boolean
  clock?: { deadline: number; timer?: ReturnType<typeof setTimeout> }
}

type Stacks = Record<ToastPosition, Entry[]>

const pause = (entry: Entry) => {
  if (!entry.clock) return

  clearTimeout(entry.clock.timer)
  entry.remaining = Math.max(0, entry.clock.deadline - performance.now())
  entry.clock = undefined
}

export class ToastStore implements ToastController {
  private stacks: Stacks = { top: [], bottom: [] }

  private listeners = new Set<() => void>()

  private attached = false

  private readonly limit: number

  constructor({ maxStored = 5 }: ToastControllerOptions = {}) {
    if (!Number.isSafeInteger(maxStored) || maxStored < 1)
      throw new RangeError('maxStored must be a positive safe integer')

    this.limit = maxStored
  }

  createBinding() {
    // Только повторный запуск эффекта того же провайдера в Strict Mode
    // должен восстановить его стопки. Новый провайдер начинает с чистого состояния.
    let saved: Stacks | undefined

    return () => {
      if (this.attached)
        throw new Error(
          'Use a separate Toast controller for each ToastProvider'
        )

      this.attached = true

      if (saved) {
        this.stacks = saved
        saved = undefined
      }

      return () => {
        this.attached = false
        saved = this.stacks
        this.stacks = { top: [], bottom: [] }

        for (const entry of [...saved.top, ...saved.bottom]) pause(entry)
      }
    }
  }

  snapshot = () => this.stacks

  subscribe = (notify: () => void) => {
    this.listeners.add(notify)

    return () => {
      this.listeners.delete(notify)
    }
  }

  private publish() {
    this.listeners.forEach((notify) => notify())
  }

  private entries() {
    return [...this.stacks.top, ...this.stacks.bottom]
  }

  private remove(entry: Entry) {
    const position = entry.options.position ?? 'top'
    pause(entry)
    this.stacks = {
      ...this.stacks,
      [position]: this.stacks[position].filter((item) => item !== entry),
    }
  }

  private expire() {
    const now = performance.now()

    for (const entry of [this.stacks.top[0], this.stacks.bottom[0]]) {
      if (entry?.clock && entry.clock.deadline <= now)
        this.close(entry.id, 'timeout')
    }
  }

  private eviction(stack: Entry[], priority: ToastOptions['priority']) {
    if (stack.length < this.limit) return

    const ordinary = [...stack]
      .reverse()
      .find((item) => item.options.priority !== 'high')

    return ordinary ?? (priority === 'high' ? stack[stack.length - 1] : null)
  }

  show = (options: ToastOptions) => {
    const { duration = 5000, position = 'top', dedupeKey } = options

    if (!Number.isFinite(duration) || duration <= 0)
      throw new RangeError('duration must be positive and finite')

    this.expire()

    if (dedupeKey !== undefined) {
      const duplicate = this.entries().find(
        (entry) => entry.options.dedupeKey === dedupeKey
      )

      if (duplicate) return duplicate.id
    }

    const stack = this.stacks[position]
    const evicted = this.eviction(stack, options.priority)

    if (evicted === null) return null

    if (evicted) this.remove(evicted)

    if (stack[0]) pause(stack[0])

    sequence += 1
    const order = sequence
    const id = String(order) as ToastId
    const entry: Entry = {
      id,
      order,
      options,
      remaining: duration,
      announced: false,
    }
    this.stacks = {
      ...this.stacks,
      [position]: [entry, ...this.stacks[position]],
    }
    this.publish()
    evicted?.options.onDismiss?.('overflow')

    return id
  }

  dismiss = (id: ToastId) => this.close(id, 'programmatic')

  close(id: ToastId, reason: ToastDismissReason) {
    const entry = this.entries().find((item) => item.id === id)

    if (!entry) return false

    const expired = entry.clock && entry.clock.deadline <= performance.now()
    this.remove(entry)
    this.publish()
    entry.options.onDismiss?.(expired ? 'timeout' : reason)

    return !expired || reason === 'timeout'
  }

  resume(entry: Entry, update: (value: number) => void) {
    const position = entry.options.position ?? 'top'

    if (this.stacks[position][0] !== entry) return

    const clock: NonNullable<Entry['clock']> = {
      deadline: performance.now() + entry.remaining,
    }
    entry.clock = clock
    const tick = () => {
      if (entry.clock !== clock) return

      const left = clock.deadline - performance.now()

      if (left <= 0) {
        this.close(entry.id, 'timeout')

        return
      }

      if (entry.options.showTimer) update(left)

      const delay = entry.options.showTimer ? left % 1000 || 1000 : left
      clock.timer = setTimeout(tick, Math.min(Math.ceil(delay), 2147483647))
    }
    tick()

    return () => {
      if (entry.clock === clock) pause(entry)
    }
  }
}
