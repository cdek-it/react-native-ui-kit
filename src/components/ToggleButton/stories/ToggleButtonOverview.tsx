import {
  IconBell,
  IconBellFilled,
  IconDiscount,
  IconStar,
  IconStarFilled,
  IconTruckDelivery,
} from '@tabler/icons-react-native'
import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { ToggleSwitch } from '../../ToggleSwitch'
import { Body, Caption, Title } from '../../Typography'

import { ToggleButton, type ToggleButtonProps } from '../ToggleButton'

const sizes = ['small', 'base', 'large', 'xlarge'] as const

type ExampleProps = Omit<ToggleButtonProps, 'checked' | 'onPress'> & {
  readonly isInitiallyChecked?: boolean
  readonly checkedIcon?: ToggleButtonProps['Icon']
}

const Example = ({
  isInitiallyChecked = false,
  Icon,
  checkedIcon = Icon,
  ...props
}: ExampleProps) => {
  const [checked, setChecked] = useState(isInitiallyChecked)

  return (
    <ToggleButton
      {...props}
      Icon={checked ? checkedIcon : Icon}
      checked={checked}
      onPress={() => setChecked(!checked)}
    />
  )
}

export const ToggleButtonOverview = () => {
  const [disabled, setDisabled] = useState(true)

  return (
    <ScrollView
      contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
    >
      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Body paragraph>
          ToggleButton включает и выключает одну настройку. Несколько кнопок
          можно включить одновременно. Для выбора одного варианта в строке
          подойдёт <StoryLink to='SelectButton' />.
        </Body>
        <View style={styles.row}>
          <Example isInitiallyChecked label='В наличии' />
          <Example label='Со скидкой' />
        </View>
        <Body paragraph size='base' style={overviewStyles.note}>
          Нажатие в любом месте кнопки меняет её состояние. В этом примере
          каждый фильтр работает независимо.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Варианты с иконками
        </Title>
        <View style={styles.row}>
          <Example Icon={IconTruckDelivery} label='Доставка' />
          <Example
            isInitiallyChecked
            Icon={IconDiscount}
            iconPos='right'
            label='Скидки'
          />
        </View>
        <View style={styles.row}>
          <Example
            iconOnly
            Icon={IconStar}
            accessibilityLabel='Избранное'
            checkedIcon={IconStarFilled}
          />
          <Example
            iconOnly
            isInitiallyChecked
            Icon={IconBell}
            accessibilityLabel='Уведомления'
            checkedIcon={IconBellFilled}
          />
        </View>
        <Body paragraph size='base' style={overviewStyles.note}>
          У кнопки без подписи иконка показывает текущее состояние. Название для
          скринридера остаётся прежним.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Ширина кнопки
        </Title>
        <Example label='Только товары с бесплатной доставкой' />
        <Body paragraph size='base' style={overviewStyles.note}>
          Ширина зависит от подписи. Если при переключении текст меняется,
          соседние кнопки могут сместиться.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Блокировка
        </Title>
        <View style={styles.row}>
          <Example
            isInitiallyChecked
            Icon={IconStar}
            checkedIcon={IconStarFilled}
            disabled={disabled}
            label='Избранное'
          />
          <Example
            Icon={IconBell}
            checkedIcon={IconBellFilled}
            disabled={disabled}
            label='Уведомления'
          />
        </View>
        <ToggleSwitch
          checked={disabled}
          label='Заблокировать кнопки'
          onCheckedChange={setDisabled}
        />
        <Body paragraph size='base' style={overviewStyles.note}>
          Заблокированные кнопки сохраняют значение. Фон у них одинаковый,
          поэтому состояние здесь показывает иконка.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Размеры
        </Title>
        <Body paragraph>
          По умолчанию используется base. Для мобильных экранов в макете
          предусмотрен xlarge.
        </Body>
        <View style={overviewStyles.examples}>
          {sizes.map((size) => (
            <View key={size} style={overviewStyles.sectionHeader}>
              <Caption style={overviewStyles.note}>{size}</Caption>
              <View style={styles.row}>
                <Example
                  Icon={IconStar}
                  checkedIcon={IconStarFilled}
                  label='Избранное'
                  size={size}
                />
                <Example
                  iconOnly
                  isInitiallyChecked
                  Icon={IconStar}
                  accessibilityLabel='Избранное'
                  checkedIcon={IconStarFilled}
                  size={size}
                />
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: semantic.dimension.space[200],
  },
}))
