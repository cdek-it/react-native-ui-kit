import { ScrollView, View } from 'react-native'

import {
  overviewFormScrollProps,
  overviewStyles,
} from '@/storybook/overviewPreset'

import { CaptionSeverity } from '../../CaptionSeverity'
import { Body, Title } from '../../Typography'

import { InputOtp } from '../InputOtp'

import { InputOtpErrorRecoveryScenario } from './InputOtpErrorRecoveryScenario'

const sampleCode = '1234'
const limitMessage = 'Лимит исчерпан. Повторите через 5 минут'
const validateOtp = (value: string) =>
  new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(value === sampleCode), 1000)
  })

export const InputOtpOverview = () => (
  <ScrollView
    {...overviewFormScrollProps}
    contentContainerStyle={overviewStyles.content}
  >
    <View style={[overviewStyles.column, overviewStyles.sections]}>
      <View style={overviewStyles.section}>
        <Body paragraph>
          Ячейки для одноразового кода расположены в одну строку. Поле принимает
          только цифры. Длину кода задаёт приложение.
        </Body>
        <Body paragraph size='base'>
          Код можно вставить целиком или выбрать из подсказки СМС. Лишние цифры
          отбрасываются. По умолчанию нажатие на любую ячейку ставит курсор в
          первую пустую.
        </Body>
        <Body paragraph size='base' style={overviewStyles.note}>
          Блокировка ввода и подсветка ошибки действуют на все ячейки сразу.
        </Body>
      </View>

      <View style={overviewStyles.examples}>
        <View style={overviewStyles.sectionHeader}>
          <Title accessibilityRole='header' level='h4'>
            Рекомендации по использованию
          </Title>
          <Body paragraph size='base'>
            За проверку кода, повторную отправку, таймер и лимит попыток
            отвечает приложение.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <View style={overviewStyles.sectionHeader}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Проверка кода
            </Body>
            <Body paragraph size='base'>
              После последней цифры запустите проверку, заблокируйте ввод и
              покажите индикатор загрузки.
            </Body>
            <Body paragraph size='base'>
              При ошибке верните курсор в первую ячейку и не стирайте код до
              ввода новой цифры.
            </Body>
          </View>
          <InputOtpErrorRecoveryScenario validateOtp={validateOtp} />
          <Body paragraph size='base' style={overviewStyles.note}>
            Верный код в примерах — {sampleCode}.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <View style={overviewStyles.sectionHeader}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Повторная отправка
            </Body>
            <Body paragraph size='base'>
              Если срок действия кода истёк, заблокируйте ввод и предложите
              запросить новый код. После отправки очистите поле, снимите ошибку,
              верните фокус в первую ячейку и перезапустите таймер.
            </Body>
          </View>
          <InputOtpErrorRecoveryScenario withResend validateOtp={validateOtp} />
        </View>

        <View style={overviewStyles.section}>
          <View style={overviewStyles.sectionHeader}>
            <Body accessibilityRole='header' size='base' weight='bold'>
              Лимит попыток
            </Body>
            <Body paragraph size='base'>
              Если попытки закончились, заблокируйте ввод и укажите, когда можно
              попробовать снова.
            </Body>
          </View>
          <InputOtp
            disabled
            accessibilityHint={limitMessage}
            accessibilityLabel='Код входа'
            length={sampleCode.length}
            value='1235'
            onChange={() => undefined}
          />
          <CaptionSeverity showIcon variant='danger'>
            {limitMessage}
          </CaptionSeverity>
        </View>
      </View>
    </View>
  </ScrollView>
)
