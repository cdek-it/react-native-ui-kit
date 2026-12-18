import { Text } from 'react-native'
import { StyleSheet, useUnistyles } from 'react-native-unistyles'

import type { ThemeType } from '../src/theme'

type TagTone = keyof ThemeType['components']['tag']['colorScheme']

const tagDefinitions: Record<
  string,
  { label: string; tone: TagTone } | undefined
> = {
  deprecated: { label: 'deprecated', tone: 'warn' },
  'version:2.0': { label: '2.0', tone: 'info' },
  'design:pending': { label: 'design pending', tone: 'secondary' },
  'migration:excluded': { label: '× no migration', tone: 'danger' },
}

export const StorybookTags = ({
  tags,
}: {
  readonly tags: readonly string[]
}) => {
  const { theme } = useUnistyles()

  return (
    <>
      {tags.map((tag) => {
        const definition = tagDefinitions[tag]

        if (!definition) return null

        const { label, tone } = definition
        const { background } = theme.components.tag.colorScheme[tone]
        const color = theme.semantic.colorScheme.color.fg.default

        return (
          <Text key={tag}>
            {' '}
            <Text style={styles.badge(color, background)}>{` ${label} `}</Text>
          </Text>
        )
      })}
    </>
  )
}

const styles = StyleSheet.create(({ components, fonts }) => ({
  badge: (color: string, backgroundColor: string) => ({
    fontSize: components.tag.root.fontSize - 1,
    fontWeight: fonts.fontWeight.demibold,
    color,
    backgroundColor,
  }),
}))
