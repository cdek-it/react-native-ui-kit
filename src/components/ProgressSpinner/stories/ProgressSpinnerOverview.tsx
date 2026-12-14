import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Caption, Title } from '../../Typography'

import { ProgressSpinner } from '../ProgressSpinner'

const sizes = ['small', 'base', 'large', 'xlarge'] as const

export const ProgressSpinnerOverview = () => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Индикатор показывает, что операция ещё идёт. Он подходит для задач без
        точного процента выполнения.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Размеры
      </Title>
      <View style={styles.sizes}>
        {sizes.map((size) => (
          <View key={size} style={styles.example}>
            <ProgressSpinner accessible={false} size={size} />
            <Caption style={overviewStyles.note}>{size}</Caption>
          </View>
        ))}
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Для строки или кнопки подойдут small и base, для блока или экрана —
        large и xlarge. Толщина линии одинакова во всех размерах.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Цвет на разных фонах
      </Title>
      <View style={styles.examples}>
        <View style={styles.preview}>
          <ProgressSpinner accessibilityLabel='Загрузка заказов' />
        </View>
        <View style={[styles.preview, styles.contrast]}>
          <ProgressSpinner
            accessibilityLabel='Сохранение изменений'
            fill='white'
          />
        </View>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Основной цвет зависит от темы. Белый индикатор в обеих темах требует
        тёмного фона.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Долгое ожидание
      </Title>
      <View
        accessible
        accessibilityLabel='Загрузка истории заказов'
        accessibilityRole='progressbar'
        accessibilityState={{ busy: true }}
        style={styles.loading}
      >
        <ProgressSpinner accessible={false} size='small' />
        <Body size='base' style={styles.loadingText}>
          Загрузка истории заказов
        </Body>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        При долгом ожидании поясните, что загружается. За блокировку повторных
        нажатий и показ результата отвечает экран. При включённом уменьшении
        движения видна неподвижная дуга.
      </Body>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }, rt) => ({
  sizes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: semantic.dimension.space[400],
  },
  example: { alignItems: 'center', gap: semantic.dimension.space[200] },
  examples: { flexDirection: 'row', gap: semantic.dimension.space[200] },
  preview: {
    flex: 1,
    minHeight: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: semantic.dimension.borderRadius[400],
  },
  contrast: {
    backgroundColor:
      rt.themeName === 'dark'
        ? semantic.colorScheme.color.bg.neutral.medium.default
        : semantic.colorScheme.color.bg.neutral.strong.default,
  },
  loadingText: { flexShrink: 1 },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[200],
  },
}))
