import {
  IconArrowRight,
  IconDeviceFloppy,
  IconDownload,
  IconPackage,
  IconShoppingCart,
} from '@tabler/icons-react-native'
import { type ReactNode, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { Badge } from '../../Badge'
import { Tooltip } from '../../Tooltip'
import { Body, Caption, Title } from '../../Typography'

import { Button } from '../Button'
import type { ButtonBaseVariant, ButtonProps, ButtonSize } from '../types'

const variantGroups = [
  {
    name: 'order',
    buttons: [
      { variant: 'primary', label: 'Оформить заказ' },
      { variant: 'tertiary', label: 'Отмена' },
    ],
  },
  {
    name: 'draft',
    buttons: [
      { variant: 'secondary', label: 'Сохранить черновик' },
      { variant: 'text', label: 'Изменить адрес' },
    ],
  },
  {
    name: 'delivery',
    buttons: [{ variant: 'link', label: 'Условия доставки' }],
  },
] satisfies ReadonlyArray<{
  name: string
  buttons: ReadonlyArray<{ variant: ButtonBaseVariant; label: string }>
}>

const sizes = ['small', 'base', 'large', 'xlarge'] satisfies ButtonSize[]

const usageRules = [
  {
    title: 'Сохраняйте высоту при изменении ширины',
    description:
      'Ширину кнопки можно подстроить под контейнер. Для изменения высоты выберите другой размер.',
  },
  {
    title: 'Подпись действия',
    description:
      'Коротко назовите действие и его результат. Начинайте подпись с заглавной буквы без капслока и точки в конце.',
  },
  {
    title: 'Единый термин',
    description:
      'Одно действие называем одинаково в пределах сценария. Не чередуйте «Удалить», «Убрать» и «Стереть» для одной операции. Не используйте жаргон.',
  },
  {
    title: 'Дайте кнопке с иконкой доступное имя',
    description:
      'Для кнопки с одной иконкой используйте узнаваемый символ и задайте доступное имя действия. Включите в него значение бейджа, если оно важно.',
  },
  {
    title: 'Различайте действие, выбор и переключение',
    description:
      'Используйте Button для действия, ToggleButton для включения режима и SelectButton для выбора одного варианта.',
  },
]

interface ButtonExampleProps {
  readonly title: string
  readonly description: string
  readonly children: ReactNode
}

const ButtonExample = ({
  title,
  description,
  children,
}: ButtonExampleProps) => (
  <View style={styles.example}>
    <View style={styles.textBlock}>
      <Title accessibilityRole='header' level='h4'>
        {title}
      </Title>
      <Body paragraph size='base'>
        {description}
      </Body>
    </View>
    <View style={styles.preview}>{children}</View>
  </View>
)

type ButtonOverviewProps = Pick<ButtonProps<ButtonBaseVariant>, 'onPress'>

const ButtonLabelExample = ({ onPress }: ButtonOverviewProps) => {
  const anchorRef = useRef<View>(null)
  const [tooltipVisible, setTooltipVisible] = useState(false)
  const label = 'Скачать накладную'

  return (
    <ButtonExample
      description='На узком экране сократите подпись, сохранив смысл. Если места для текста всё ещё мало, используйте узнаваемую иконку с подсказкой.'
      title='Иконка и длинная подпись'
    >
      <View style={[styles.sample, styles.fullRow]}>
        <Body size='base'>Полная подпись</Body>
        <Button
          Icon={IconDownload}
          label='Скачать накладную по текущему заказу в формате PDF'
          style={styles.fullRow}
          onPress={onPress}
        />
      </View>
      <View style={styles.narrowSample}>
        <Body size='base'>Короткая подпись</Body>
        <Button Icon={IconDownload} label={label} onPress={onPress} />
      </View>
      <View style={styles.sample}>
        <Body size='base'>Только иконка</Body>
        <Button
          iconOnly
          Icon={IconDownload}
          accessibilityLabel={label}
          pressableRef={anchorRef}
          onPress={(event) => {
            setTooltipVisible(true)
            onPress?.(event)
          }}
        />
      </View>
      <Caption color='secondary' style={styles.fullRow}>
        При нехватке места подпись переносится, так текст действия остается
        виден даже при увеличенном шрифте.
      </Caption>
      <Tooltip
        anchorRef={anchorRef}
        isVisible={tooltipVisible}
        text={label}
        onClose={() => setTooltipVisible(false)}
      />
    </ButtonExample>
  )
}

export const ButtonOverview = ({ onPress }: ButtonOverviewProps) => (
  <ScrollView contentContainerStyle={styles.content}>
    <View style={styles.column}>
      <Body paragraph>
        Button запускает действие. Кнопкой можно отправить форму, подтвердить
        операцию или открыть диалог.
      </Body>
    </View>

    <View style={[styles.column, styles.section]}>
      <ButtonExample
        description='В одном блоке выделяйте одно действие. К primary или secondary подбирайте дополнение с меньшим акцентом.'
        title='Варианты и сочетания'
      >
        {variantGroups.map(({ name, buttons }) => (
          <View key={name} style={[styles.preview, styles.fullRow]}>
            {buttons.map(({ variant, label }) => (
              <View key={variant} style={styles.sample}>
                <Body size='base'>{variant}</Body>
                <Button label={label} variant={variant} onPress={onPress} />
              </View>
            ))}
          </View>
        ))}
      </ButtonExample>

      <ButtonExample
        description='По умолчанию используется base.'
        title='Размеры'
      >
        {sizes.map((size) => (
          <View key={size} style={styles.sample}>
            <Body size='base'>{size}</Body>
            <Button label='Далее' size={size} onPress={onPress} />
          </View>
        ))}
      </ButtonExample>

      <ButtonExample
        description='Существенное условие подписки можно вынести в короткое пояснение рядом.'
        title='Цена и условия'
      >
        <Button label='Оплатить 1 200 ₽' onPress={onPress} />
      </ButtonExample>

      <ButtonExample
        description='Подпись процесса пишите как «Сохраняем…», «Отправляем…». Не обещайте успех до завершения фразами «Сохранено» и «Отправлено».'
        title='Состояния'
      >
        <View style={styles.sample}>
          <Body size='base'>Обычное</Body>
          <Button Icon={IconDeviceFloppy} label='Сохранить' onPress={onPress} />
        </View>
        <View style={styles.sample}>
          <Body size='base'>Загрузка</Body>
          <Button loading Icon={IconDeviceFloppy} label='Сохраняем…' />
        </View>
        <View style={styles.sample}>
          <Body size='base'>Недоступно</Body>
          <Button disabled Icon={IconDeviceFloppy} label='Сохранить' />
        </View>
        <Caption color='secondary' style={styles.fullRow}>
          В состоянии загрузки - лоудер заменяет иконку
        </Caption>
      </ButtonExample>

      <ButtonExample
        description='Иконка уточняет действие. Бейдж может показать счётчик, например число товаров в корзине.'
        title='Иконки и бейдж'
      >
        <Button
          Icon={IconPackage}
          label='Отправить посылку'
          onPress={onPress}
        />
        <Button
          Icon={IconArrowRight}
          iconPosition='postfix'
          label='Перейти к оплате'
          variant='text'
          onPress={onPress}
        />
        <Button
          iconOnly
          rounded
          Icon={IconShoppingCart}
          accessibilityLabel='Корзина, 3 товара'
          badge={<Badge>3</Badge>}
          variant='tertiary'
          onPress={onPress}
        />
      </ButtonExample>

      <ButtonLabelExample onPress={onPress} />
    </View>

    <View style={[styles.column, styles.section]}>
      <Title accessibilityRole='header' level='h2'>
        Как использовать
      </Title>
      {usageRules.map(({ title, description }) => (
        <View key={title} style={styles.textBlock}>
          <Title accessibilityRole='header' level='h4'>
            {title}
          </Title>
          <Body paragraph size='base'>
            {description}
          </Body>
        </View>
      ))}
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  content: {
    paddingTop: semantic.dimension.space[400],
    paddingBottom: semantic.dimension.space[800],
    gap: semantic.dimension.space[800],
  },
  column: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: semantic.dimension.space[400],
  },
  section: { gap: semantic.dimension.space[500] },
  example: { gap: semantic.dimension.space[200] },
  textBlock: { gap: semantic.dimension.space[100] },
  preview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
    gap: semantic.dimension.space[400],
  },
  fullRow: { width: '100%' },
  sample: {
    alignItems: 'flex-start',
    flexShrink: 1,
    gap: semantic.dimension.space[100],
  },
  narrowSample: {
    width: 200,
    maxWidth: '100%',
    gap: semantic.dimension.space[100],
  },
}))
