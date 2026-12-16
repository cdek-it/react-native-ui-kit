import { FullUI } from '@storybook/react-native-ui'
import { type ComponentProps, useMemo } from 'react'
import { Text } from 'react-native'

import { StorybookTags } from './StorybookTags'

export const StorybookStatusUI = ({
  storyHash,
  ...props
}: ComponentProps<typeof FullUI>) => {
  const taggedStoryHash = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(storyHash).map(([id, entry]) => {
          if (entry.type !== 'story') return [id, entry]

          const { tags } = entry

          return [
            id,
            {
              ...entry,
              renderLabel: (item: { name: string }) => (
                <Text>
                  {item.name}
                  <StorybookTags tags={tags} />
                </Text>
              ),
            },
          ]
        })
      ),
    [storyHash]
  )

  return <FullUI {...props} storyHash={taggedStoryHash} />
}
