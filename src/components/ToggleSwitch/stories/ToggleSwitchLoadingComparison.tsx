import { ScrollView, View } from 'react-native'

import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'
import { ProgressSpinner } from '../../ProgressSpinner'
import { Title } from '../../Typography'

import { ToggleSwitch } from '../ToggleSwitch'
import type { ToggleSwitchProps } from '../types'

type Props = Pick<ToggleSwitchProps, 'checked'>

export const ToggleSwitchLoadingComparison = ({ checked }: Props) => {
  const control = (
    <ToggleSwitch
      disabled
      accessibilityState={{ busy: true }}
      checked={checked}
      label='СМС о заказе'
    />
  )

  return (
    <ScrollView contentContainerStyle={overviewStyles.content}>
      <View style={[overviewStyles.column, styles.examples]}>
        <View style={styles.example}>
          <Title accessibilityRole='header' level='h4'>
            Лоудер рядом с подписью
          </Title>
          <View style={styles.row}>
            {control}
            <View
              accessibilityElementsHidden
              importantForAccessibility='no-hide-descendants'
              style={styles.rowLoader}
            >
              <ProgressSpinner size='small' />
            </View>
          </View>
        </View>

        <View style={styles.example}>
          <Title accessibilityRole='header' level='h4'>
            Лоудер на бегунке
          </Title>
          <View style={styles.row}>
            {control}
            <View
              accessibilityElementsHidden
              importantForAccessibility='no-hide-descendants'
              pointerEvents='none'
              style={styles.handleLoader(checked)}
            >
              <ProgressSpinner fill='white' size='small' />
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create(
  ({ components: { toggleswitch }, semantic }) => {
    const { root, handle } = toggleswitch
    const { space } = semantic.dimension

    return {
      examples: { gap: space[600] },
      example: { gap: space[200] },
      row: { flexDirection: 'row', gap: space[200] },
      rowLoader: { height: root.height, justifyContent: 'center' },
      handleLoader: (checked: boolean) => ({
        position: 'absolute',
        top: root.gap,
        left: checked ? root.width - root.gap - handle.size : root.gap,
        width: handle.size,
        height: handle.size,
        alignItems: 'center',
        justifyContent: 'center',
        // Keep the edge of the thumb visible around the spinner.
        transform: [{ scale: 0.75 }],
      }),
    }
  }
)
