import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from 'react'
import { type TextInput, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Button } from '../../Button'
import { CaptionSeverity } from '../../CaptionSeverity'
import { ProgressSpinner } from '../../ProgressSpinner'
import { Body } from '../../Typography'

import { InputOtp } from '../InputOtp'

const OTP_LENGTH = 4
const resendDelaySeconds = 30
const invalidMessage = 'Неверный код. Попробуйте ещё раз'
const expiredMessage = 'Срок действия кода истёк'
const successMessage = 'Код принят'

type Status = 'editing' | 'checking' | 'error' | 'accepted'

interface InputOtpErrorRecoveryScenarioProps {
  readonly withResend?: boolean
  readonly inputRef?: Ref<TextInput | null>
  readonly validateOtp: (value: string) => Promise<boolean>
}

export const InputOtpErrorRecoveryScenario = ({
  withResend = false,
  inputRef: propsInputRef,
  validateOtp,
}: InputOtpErrorRecoveryScenarioProps) => {
  const inputRef = useRef<TextInput>(null)
  const initialValue = withResend ? '12' : ''
  const [status, setStatus] = useState<Status>('editing')
  const [selection, setSelection] = useState({ start: 0, end: 0 })
  const [value, setValue] = useState(initialValue)
  const [seconds, setSeconds] = useState(0)
  const countingDown = seconds > 0 && status !== 'accepted'
  const sentMessage = `Новый код отправлен. Повторно через ${seconds} с`
  const awaitingInput = status === 'editing' || status === 'error'
  const expired = withResend && awaitingInput && !countingDown
  const invalid = status === 'error' && !expired
  const errorMessage = expired
    ? expiredMessage
    : invalid
      ? invalidMessage
      : undefined

  useImperativeHandle<TextInput | null, TextInput | null>(
    propsInputRef,
    () => inputRef.current
  )

  const onChange = useCallback(
    async (nextValue: string) => {
      const next = status === 'error' ? nextValue.slice(0, 1) : nextValue
      setSelection({ start: next.length, end: next.length })
      setValue(next)

      if (next.length < OTP_LENGTH) {
        setStatus('editing')

        return
      }

      inputRef.current?.blur()
      setStatus('checking')
      const isValid = await validateOtp(next)
      setStatus(isValid ? 'accepted' : 'error')
    },
    [status, validateOtp]
  )

  useEffect(() => {
    if (invalid || (status === 'editing' && countingDown)) {
      inputRef.current?.focus()
    }
  }, [status, invalid, countingDown])

  useEffect(() => {
    if (!countingDown) return

    const timer = setInterval(() => setSeconds((left) => left - 1), 1000)

    return () => clearInterval(timer)
  }, [countingDown])

  const restart = (nextValue: string, secondsLeft: number) => {
    setSeconds(secondsLeft)
    setValue(nextValue)
    setSelection({ start: 0, end: 0 })
    setStatus('editing')
  }

  return (
    <View style={overviewStyles.section}>
      <InputOtp
        accessibilityHint={errorMessage}
        accessibilityLabel={
          withResend ? 'Новый код из СМС' : 'Код подтверждения'
        }
        accessibilityState={{ busy: status === 'checking' }}
        disabled={!awaitingInput || expired}
        error={invalid}
        inputRef={inputRef}
        length={OTP_LENGTH}
        selection={selection}
        value={value}
        onChange={onChange}
        onFocus={() => {
          if (status === 'error') {
            setSelection({ start: 0, end: 1 })
          }
        }}
      />
      {status === 'checking' ? (
        <View style={styles.checking}>
          <ProgressSpinner size='small' />
          <Body accessibilityLiveRegion='polite' size='base'>
            Проверяем код
          </Body>
        </View>
      ) : null}
      {errorMessage ? (
        <CaptionSeverity showIcon accessibilityRole='alert' variant='danger'>
          {errorMessage}
        </CaptionSeverity>
      ) : null}
      {withResend && awaitingInput ? (
        countingDown ? (
          <CaptionSeverity>{sentMessage}</CaptionSeverity>
        ) : (
          <Button
            label='Отправить код повторно'
            size='small'
            variant='tertiary'
            onPress={() => restart('', resendDelaySeconds)}
          />
        )
      ) : null}
      {status === 'accepted' ? (
        <>
          <CaptionSeverity
            showIcon
            accessibilityLiveRegion='polite'
            variant='success'
          >
            {successMessage}
          </CaptionSeverity>
          <Button
            label='Повторить пример'
            size='small'
            variant='tertiary'
            onPress={() => restart(initialValue, 0)}
          />
        </>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  checking: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[200],
  },
}))
