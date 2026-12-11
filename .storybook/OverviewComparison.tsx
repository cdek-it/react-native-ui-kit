import {
  IconCircleCheckFilled,
  IconCircleXFilled,
} from '@tabler/icons-react-native'
import type { ReactNode } from 'react'
import { useWindowDimensions, View } from 'react-native'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import { Body } from '../src/components/Typography'

export interface OverviewComparisonRow {
  readonly id: string
  readonly recommended: ReactNode
  readonly discouraged: ReactNode
  readonly recommendedLabel?: string
  readonly discouragedLabel?: string
  readonly rule: string
  readonly description?: string
  readonly layout?: 'columns' | 'stacked'
}

const comparisonColors = {
  recommended: { icon: '#3e835c', line: '#7cb79c' },
  discouraged: { icon: '#bf5155', line: '#dd9da0' },
}

const ComparisonLine = ({
  recommended,
  vertical = false,
}: {
  readonly recommended: boolean
  readonly vertical?: boolean
}) => (
  <View
    style={[
      styles.line,
      vertical ? styles.verticalLine : styles.horizontalLine,
      {
        backgroundColor:
          comparisonColors[recommended ? 'recommended' : 'discouraged'].line,
      },
    ]}
  />
)

const ComparisonLabel = ({
  recommended,
  showLine,
  children,
}: {
  readonly recommended: boolean
  readonly showLine: boolean
  readonly children: string
}) => {
  const { theme, rt } = useUnistyles()
  const colors = comparisonColors[recommended ? 'recommended' : 'discouraged']
  const iconColor = rt.themeName === 'dark' ? colors.line : colors.icon
  const Icon = recommended ? IconCircleCheckFilled : IconCircleXFilled

  return (
    <View style={styles.label}>
      {showLine && <ComparisonLine recommended={recommended} />}
      <View style={styles.labelContent}>
        <Icon
          accessible={false}
          color={iconColor}
          size={theme.semantic.dimension.size[400]}
        />
        <Body size='base' style={styles.labelText}>
          {children}
        </Body>
      </View>
    </View>
  )
}

export const OverviewComparison = ({
  rows,
}: {
  readonly rows: readonly OverviewComparisonRow[]
}) => {
  const { width, fontScale } = useWindowDimensions()
  const narrow = width / fontScale < 360
  return (
    <View style={styles.comparison}>
      {rows.map((row, index) => {
        const { id, recommended, discouraged, rule, description } = row
        const stacked = row.layout === 'stacked' || narrow
        const recommendedLabel = (
          <ComparisonLabel recommended showLine={!stacked}>
            {row.recommendedLabel ?? 'Можно'}
          </ComparisonLabel>
        )
        const discouragedLabel = (
          <ComparisonLabel recommended={false} showLine={!stacked}>
            {row.discouragedLabel ?? 'Не стоит'}
          </ComparisonLabel>
        )

        return (
          <View key={id} style={[styles.pair, index > 0 && styles.separator]}>
            <View style={styles.rule}>
              <Body accessibilityRole='header' size='base' weight='bold'>
                {rule}
              </Body>
              {description ? (
                <Body paragraph size='base' style={styles.description}>
                  {description}
                </Body>
              ) : null}
            </View>
            {stacked ? (
              <View style={styles.stack}>
                <View style={styles.stackedExample}>
                  <ComparisonLine recommended vertical />
                  <View style={[styles.cell, styles.preview]}>
                    {recommended}
                    {recommendedLabel}
                  </View>
                </View>
                <View style={styles.stackedExample}>
                  <ComparisonLine recommended={false} vertical />
                  <View style={[styles.cell, styles.preview]}>
                    {discouraged}
                    {discouragedLabel}
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.preview}>
                <View style={styles.columns}>
                  <View style={styles.cell}>{recommended}</View>
                  <View style={styles.cell}>{discouraged}</View>
                </View>
                <View style={styles.columns}>
                  <View style={styles.cell}>{recommendedLabel}</View>
                  <View style={styles.cell}>{discouragedLabel}</View>
                </View>
              </View>
            )}
          </View>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create(({ semantic }, rt) => ({
  comparison: { gap: semantic.dimension.space[500] },
  pair: { gap: semantic.dimension.space[200] },
  separator: {
    paddingTop: semantic.dimension.space[300],
    borderTopWidth: semantic.dimension.borderWidth[100],
    borderTopColor: semantic.colorScheme.color.border.neutral.default,
  },
  columns: { flexDirection: 'row', gap: semantic.dimension.space[400] },
  stack: { gap: semantic.dimension.space[300] },
  stackedExample: { flexDirection: 'row', gap: semantic.dimension.space[200] },
  cell: { flex: 1, minWidth: 0 },
  preview: { gap: semantic.dimension.space[100] },
  rule: { gap: semantic.dimension.space[100] },
  description: { color: semantic.colorScheme.color.fg.subtle },
  label: { gap: semantic.dimension.space[150] },
  line: { opacity: rt.themeName === 'dark' ? 0.55 : 1 },
  horizontalLine: { height: semantic.dimension.borderWidth[100] },
  verticalLine: {
    width: semantic.dimension.borderWidth[200],
    borderRadius: semantic.dimension.borderRadius[100],
  },
  labelContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: semantic.dimension.space[150],
  },
  labelText: { flex: 1 },
}))
