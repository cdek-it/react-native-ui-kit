import { useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'

import { StoryLink } from '@/storybook/StoryLink'
import {
  overviewFormScrollProps,
  overviewStyles,
} from '@/storybook/overviewPreset'

import { CaptionSeverity } from '../../../CaptionSeverity'
import { Tooltip } from '../../../Tooltip'
import { Body, Title } from '../../../Typography'
import { InputText, type InputTextProps } from '../InputText'

const sizes = ['small', 'base', 'large', 'xlarge'] satisfies Array<
  NonNullable<InputTextProps['size']>
>

const indexError = 'Укажите индекс из 6 цифр'

const IndexWithError = () => {
  const [value, setValue] = useState('10100')
  const [focused, setFocused] = useState(false)
  const invalid = !focused && value.length > 0 && !/^\d{6}$/.test(value)

  return (
    <InputText
      accessibilityHint={invalid ? indexError : undefined}
      caption={
        invalid ? (
          <CaptionSeverity showIcon variant='danger'>
            {indexError}
          </CaptionSeverity>
        ) : undefined
      }
      keyboardType='number-pad'
      label='Почтовый индекс'
      maxLength={6}
      placeholder='6 цифр'
      state={invalid ? 'danger' : 'default'}
      value={value}
      onBlur={() => setFocused(false)}
      onChangeText={setValue}
      onFocus={() => setFocused(true)}
    />
  )
}

const PlaceholderExample = () => (
  <View style={overviewStyles.section}>
    <View style={overviewStyles.sectionHeader}>
      <Title accessibilityRole='header' level='h4'>
        Бегущая строка
      </Title>
      <Body paragraph size='base' style={overviewStyles.note}>
        Длинная подсказка прокручивается до конца, плавно исчезает и снова
        появляется с начала строки.
      </Body>
    </View>
    <View style={overviewStyles.examples}>
      <InputText label='Номер заказа' placeholder='Например, 12345678' />
      <View style={overviewStyles.section}>
        <InputText
          label='Поиск отправления'
          placeholder='Введите номер накладной, номер заказа или телефон получателя'
        />
        <Body paragraph size='base' style={overviewStyles.note}>
          Введите текст в поле поиска, затем очистите его. Подсказка снова
          начнёт двигаться.
        </Body>
      </View>
    </View>
  </View>
)

export const InputTextOverview = ({
  tooltipText,
}: {
  readonly tooltipText: string
}) => {
  const anchorRef = useRef<View>(null)
  const [tooltipVisible, setTooltipVisible] = useState(false)

  return (
    <ScrollView
      {...overviewFormScrollProps}
      contentContainerStyle={overviewStyles.content}
      onScrollBeginDrag={() => setTooltipVisible(false)}
    >
      <View style={[overviewStyles.column, overviewStyles.sections]}>
        <View style={overviewStyles.section}>
          <Body paragraph>
            Однострочное поле ввода для имени, адреса или номера заказа.
          </Body>
          <Body paragraph size='base' style={overviewStyles.note}>
            В примере <StoryLink to='Input Text With Mask' /> маска задаёт
            формат ввода. <StoryLink to='InputGroup' /> добавляет элементы по
            краям поля, а <StoryLink to='Password' /> скрывает введённый текст.
          </Body>
        </View>

        <PlaceholderExample />

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Три режима подписи
          </Title>
          <View style={overviewStyles.examples}>
            <View style={overviewStyles.section}>
              <Body accessibilityRole='header' size='base' weight='bold'>
                Постоянная над полем
              </Body>
              <InputText
                required
                autoCapitalize='none'
                caption='Сюда пришлём электронный чек'
                keyboardType='email-address'
                label='Электронная почта'
                placeholder='name@example.com'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                Звёздочка отмечает обязательное поле. За проверку отвечает
                форма.
              </Body>
            </View>
            <View style={overviewStyles.section}>
              <Body accessibilityRole='header' size='base' weight='bold'>
                Плавающая внутри поля
              </Body>
              <InputText
                floatLabel='Город доставки'
                placeholder='Например, Казань'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                При фокусе подпись поднимается и появляется пример ввода. После
                ввода подпись остаётся сверху. Если места мало, она сокращается
                с многоточием.
              </Body>
            </View>
            <View style={overviewStyles.section}>
              <Body accessibilityRole='header' size='base' weight='bold'>
                Без подписи
              </Body>
              <InputText
                accessibilityLabel='Поиск заказов по номеру'
                placeholder='Номер заказа'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                Плейсхолдер исчезает при вводе. Имя для скринридера можно задать
                отдельно.
              </Body>
            </View>
          </View>
        </View>

        <View style={overviewStyles.section}>
          <View style={overviewStyles.sectionHeader}>
            <Title accessibilityRole='header' level='h4'>
              Иконка подсказки
            </Title>
            <Body paragraph size='base'>
              К постоянной подписи можно добавить иконку.
            </Body>
          </View>
          <InputText
            accessibilityHint={tooltipText}
            label='Код домофона'
            labelInfo={{
              iconRef: anchorRef,
              onPress: () => setTooltipVisible(true),
            }}
            placeholder='Код или номер квартиры'
          />
          <Body paragraph size='base' style={overviewStyles.note}>
            По нажатию на иконку или подпись рекомендуем открывать{' '}
            <StoryLink to='Tooltip' /> или BottomSheet.
          </Body>
        </View>

        <View style={overviewStyles.section}>
          <View style={overviewStyles.sectionHeader}>
            <Title accessibilityRole='header' level='h4'>
              Размеры
            </Title>
            <Body paragraph size='base' style={overviewStyles.note}>
              От base до xlarge растёт высота строки, а размер шрифта остаётся
              прежним. У поля с плавающей подписью все размеры выглядят
              одинаково.
            </Body>
          </View>
          <View style={overviewStyles.examples}>
            {sizes.map((size) => (
              <View key={size} style={overviewStyles.section}>
                <Body size='base'>{size}</Body>
                <InputText
                  accessibilityLabel={`Номер заказа, ${size}`}
                  placeholder='Номер заказа'
                  size={size}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Состояния поля
          </Title>
          <View style={overviewStyles.examples}>
            <View style={overviewStyles.section}>
              <InputText
                defaultValue='Санкт-Петербург, Большой проспект Петроградской стороны, дом 18'
                label='Адрес доставки'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                На iPhone, когда поле теряет фокус, конец длинной строки
                заменяется многоточием. Кнопка очистки появляется, когда в
                редактируемом поле есть текст.
              </Body>
            </View>
            <View style={overviewStyles.section}>
              <InputText readOnly label='Номер отправления' value='12345678' />
              <Body paragraph size='base' style={overviewStyles.note}>
                В режиме чтения значение нельзя изменить или очистить.
              </Body>
            </View>
            <View style={overviewStyles.section}>
              <InputText
                disabled
                caption='Сначала укажите город доставки'
                label='Пункт выдачи'
                placeholder='Адрес пункта выдачи'
              />
              <Body paragraph size='base' style={overviewStyles.note}>
                В отключённом поле недоступны и ввод, и встроенные действия.
              </Body>
            </View>
          </View>
        </View>

        <View style={overviewStyles.section}>
          <Title accessibilityRole='header' level='h4'>
            Исправление ошибки
          </Title>
          <IndexWithError />
          <Body paragraph size='base' style={overviewStyles.note}>
            При фокусе ошибка исчезает. Допишите шестую цифру и нажмите за
            пределами поля. Если индекс неполный, форма снова покажет ошибку.
          </Body>
          <StoryLink isStandalone to='CaptionSeverity' />
        </View>
      </View>
      <Tooltip
        anchorRef={anchorRef}
        isVisible={tooltipVisible}
        text={tooltipText}
        onClose={() => setTooltipVisible(false)}
      />
    </ScrollView>
  )
}
