import {
  IconArrowRight,
  IconDeviceFloppy,
  IconDownload,
  IconPackage,
  IconShoppingCart,
} from '@tabler/icons-react-native'
import { type ReactNode, useRef, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Badge } from '../../Badge'
import { Tooltip } from '../../Tooltip'
import { Body, Title } from '../../Typography'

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

interface ButtonExampleProps {
  readonly title: string
  readonly description: ReactNode
  readonly children: ReactNode
}

const ButtonExample = ({
  title,
  description,
  children,
}: ButtonExampleProps) => (
  <View style={overviewStyles.section}>
    <View style={overviewStyles.sectionHeader}>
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
      description={
        <Text>
          Если места мало, сократите подпись или оставьте узнаваемую иконку с{' '}
          <StoryLink label='подсказкой' to='Tooltip' />.
        </Text>
      }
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
      <Body paragraph size='base' style={[styles.fullRow, overviewStyles.note]}>
        При нехватке места подпись переносится. Текст действия остаётся виден
        даже при увеличенном шрифте.
      </Body>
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
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Кнопка запускает действие, например отправляет форму или открывает{' '}
        <StoryLink label='диалог' to='Dialog' />.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.sections]}>
      <ButtonExample
        description={
          <Text>
            В одном блоке выделите главное действие. Рядом с primary или
            secondary поставьте менее заметную кнопку. Цвет по смыслу действия
            можно выбрать в <StoryLink to='ButtonSeverity' />.
          </Text>
        }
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
        description='По умолчанию — base. Ширину можно менять отдельно, высоту задаёт размер.'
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
        description='Сумму укажите на кнопке, условия оплаты — рядом.'
        title='Цена и условия'
      >
        <View style={styles.sample}>
          <Button label='Оплатить 1 200 ₽' onPress={onPress} />
          <Body paragraph size='base' style={overviewStyles.note}>
            За год подписки без автопродления
          </Body>
        </View>
      </ButtonExample>

      <ButtonExample
        description='Пока действие не завершилось, назовите процесс.'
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
        <Body
          paragraph
          size='base'
          style={[styles.fullRow, overviewStyles.note]}
        >
          При загрузке лоудер заменяет иконку, а кнопка блокирует повторные
          нажатия.
        </Body>
      </ButtonExample>

      <ButtonExample
        description={
          <Text>
            Иконка может стоять до или после текста. Для кнопки без подписи
            задайте доступное имя и включите в него важное значение{' '}
            <StoryLink label='бейджа' to='Badge' />.
          </Text>
        }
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
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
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
