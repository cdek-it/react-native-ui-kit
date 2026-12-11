import { ScrollView, View } from 'react-native'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Body, Caption, Title } from '../../Typography'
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

const TooltipEdgeExample = ({ text }: { readonly text: string }) => {
  const { theme } = useUnistyles()

  return (
    <View style={styles.edgePreview}>
      <View style={styles.edgeTooltip}>
        <TooltipBubble
          maxWidth={theme.components.tooltip.root.maxWidth}
          position='top'
          text={text}
        />
      </View>
      <View style={styles.anchorLabel}>
        <Caption>Элемент</Caption>
      </View>
    </View>
  )
}

export const TooltipOverview = ({ text }: { readonly text: string }) => {
  const { theme } = useUnistyles()

  return (
    <ScrollView
      contentContainerStyle={[overviewStyles.content, styles.content]}
      style={styles.root}
    >
      <View style={[overviewStyles.column, styles.section]}>
        <Body paragraph>
          Tooltip показывает короткое текстовое пояснение к элементу интерфейса.
        </Body>
        <Body paragraph size='base' style={styles.note}>
          Внутри подсказки размещайте только текст. Ошибки и обязательные
          инструкции показывайте сразу на экране.
        </Body>
      </View>

      <View style={[overviewStyles.column, styles.section]}>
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
        <Body paragraph size='base' style={styles.note}>
          Размер стрелки, отступы и скругление задаёт компонент.
        </Body>
      </View>

      <View style={[overviewStyles.column, styles.section]}>
        <View style={styles.sectionHeader}>
          <Title accessibilityRole='header' level='h4'>
            Перенос у границы
          </Title>
          <Body paragraph size='base'>
            При нехватке места подсказка сначала пробует противоположную
            сторону. В примере она показана сверху.
          </Body>
        </View>
        <TooltipEdgeExample text={text} />
      </View>

      <View style={[overviewStyles.column, styles.section]}>
        <Title accessibilityRole='header' level='h4'>
          Длинный текст
        </Title>
        <TooltipBubble
          maxWidth={theme.components.tooltip.root.maxWidth}
          position='top'
          text='По этому номеру можно отслеживать отправление в приложении или на сайте'
        />
        <Body paragraph size='base' style={styles.note}>
          При ограниченной ширине текст переносится. Когда высоты не хватает,
          содержимое можно прокрутить внутри подсказки.
        </Body>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create(({ semantic }, rt) => ({
  root: { flex: 1 },
  content: { gap: semantic.dimension.space[800] },
  section: { gap: semantic.dimension.space[200] },
  sectionHeader: { gap: semantic.dimension.space[100] },
  note: { color: semantic.colorScheme.color.fg.subtle },
  edgePreview: {
    minHeight: semantic.dimension.size[1500],
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: semantic.dimension.space[100],
    paddingTop: semantic.dimension.space[400],
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: semantic.colorScheme.color.border.neutral.default,
    borderRadius: semantic.dimension.borderRadius[400],
  },
  edgeTooltip: { alignSelf: 'center' },
  anchorLabel: {
    paddingHorizontal: semantic.dimension.space[400],
    paddingVertical: semantic.dimension.space[200],
    borderRadius: semantic.dimension.borderRadius[400],
    backgroundColor:
      rt.themeName === 'dark'
        ? semantic.colorScheme.color.bg.surface.default.default
        : semantic.colorScheme.color.bg.surface.canvas.default,
  },
  gallery: { gap: semantic.dimension.space[500] },
  galleryRow: { flexDirection: 'row', gap: semantic.dimension.space[500] },
  example: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
    gap: semantic.dimension.space[200],
  },
}))
