import { IconHelp } from '@tabler/icons-react-native'
import { useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Button } from '../../Button'
import { Body, Title } from '../../Typography'

import { Tooltip } from '../Tooltip'
import { TooltipBubble } from '../internal/TooltipBubble'
import type { TooltipPosition } from '../types'

const positionRows = [
  ['top', 'bottom'],
  ['left', 'right'],
] satisfies readonly TooltipPosition[][]
const sideLabels = {
  top: 'Сверху',
  bottom: 'Снизу',
  left: 'Слева',
  right: 'Справа',
}

const TooltipEdgeExample = () => {
  const anchorRef = useRef<View>(null)
  const [visible, setVisible] = useState(false)
  const hint = 'Номер есть в письме о заказе'

  return (
    <View style={styles.anchor}>
      <Button
        iconOnly
        Icon={IconHelp}
        accessibilityHint={hint}
        accessibilityLabel='Где найти номер заказа?'
        pressableRef={anchorRef}
        variant='tertiary'
        onPress={() => setVisible(true)}
      />
      <Tooltip
        anchorRef={anchorRef}
        isVisible={visible}
        position='left'
        text={hint}
        onClose={() => setVisible(false)}
      />
    </View>
  )
}

export const TooltipOverview = ({ text }: { readonly text: string }) => {
  const { theme } = useUnistyles()

  return (
    <ScrollView
      contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
      style={styles.root}
    >
      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Body paragraph>
          Подсказка кратко поясняет элемент интерфейса. Внутри — только текст.
        </Body>
        <Body paragraph size='base' style={overviewStyles.note}>
          При включённом скринридере подсказка не появляется. Задайте пояснение
          самому элементу. Ошибки и обязательные инструкции показывайте сразу.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Расположение
        </Title>
        <View style={styles.gallery}>
          {positionRows.map((row) => (
            <View key={row[0]} style={styles.galleryRow}>
              {row.map((position) => (
                <View key={position} style={styles.example}>
                  <Body size='base'>{sideLabels[position]}</Body>
                  <TooltipBubble
                    maxHeight={theme.semantic.dimension.size[1600]}
                    maxWidth={theme.components.tooltip.root.maxWidth}
                    position={position}
                    text={text}
                  />
                </View>
              ))}
            </View>
          ))}
        </View>
        <Body paragraph size='base' style={overviewStyles.note}>
          В приложении подсказка по умолчанию открывается сверху.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <View style={overviewStyles.sectionHeader}>
          <Title accessibilityRole='header' level='h4'>
            Перенос у границы
          </Title>
          <Body paragraph size='base'>
            Нажмите на значок. В примере для подсказки выбрана левая сторона.
          </Body>
        </View>
        <TooltipEdgeExample />
        <Body paragraph size='base' style={overviewStyles.note}>
          Если места мало, подсказка откроется с противоположной стороны. Если
          обе стороны заняты, компонент выберет самую свободную. Касание снаружи
          закрывает подсказку.
        </Body>
      </View>

      <View style={[overviewStyles.column, overviewStyles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Длинный текст
        </Title>
        <TooltipBubble
          maxWidth={theme.components.tooltip.root.maxWidth}
          position='top'
          text='По этому номеру можно отслеживать отправление в приложении или на сайте'
        />
        <Body paragraph size='base' style={overviewStyles.note}>
          Текст переносится по ширине. Если не хватает высоты, его можно
          прокрутить внутри подсказки.
        </Body>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create(({ semantic }) => ({
  root: { flex: 1 },
  anchor: { alignItems: 'flex-start' },
  gallery: { gap: semantic.dimension.space[500] },
  galleryRow: { flexDirection: 'row', gap: semantic.dimension.space[500] },
  example: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
    gap: semantic.dimension.space[200],
  },
}))
