import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Avatar } from '../../Avatar'
import { ToggleSwitch } from '../../ToggleSwitch'
import { Body, Caption, Title } from '../../Typography'

import { Skeleton } from '../Skeleton'

const avatarSize = 48

const ProfileExample = () => {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading ? (
        <View
          accessible
          accessibilityLabel='Загрузка профиля'
          accessibilityState={{ busy: true }}
          style={styles.profile}
        >
          <Skeleton style={styles.avatar} />
          <View style={styles.lines}>
            <Skeleton style={[styles.line, styles.profileName]} />
            <Skeleton style={[styles.line, styles.profileContact]} />
          </View>
        </View>
      ) : (
        <View style={styles.profile}>
          <Avatar size={avatarSize} type='label'>
            АК
          </Avatar>
          <View style={styles.profileText}>
            <Body size='base' weight='bold'>
              Анна Котова
            </Body>
            <Caption style={overviewStyles.note}>anna@example.com</Caption>
          </View>
        </View>
      )}
      <ToggleSwitch
        checked={loading}
        label='Загрузка профиля'
        onCheckedChange={setLoading}
      />
    </>
  )
}

export const SkeletonOverview = () => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Заглушки повторяют форму и размер будущего содержимого, чтобы при его
        появлении элементы оставались на месте.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Профиль
      </Title>
      <ProfileExample />
      <Body paragraph size='base' style={overviewStyles.note}>
        Состояние загрузки задаётся всему блоку. Заглушки не получают фокус и не
        реагируют на нажатия.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Список заказов
      </Title>
      <View
        accessible
        accessibilityLabel='Загрузка заказов'
        accessibilityState={{ busy: true }}
        style={styles.orders}
      >
        {[1, 2, 3].map((order) => (
          <View key={order} style={styles.order}>
            <Skeleton style={styles.orderImage} />
            <View style={styles.lines}>
              <Skeleton style={[styles.line, styles.orderNumber]} />
              <Skeleton style={[styles.line, styles.orderStatus]} />
            </View>
          </View>
        ))}
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Блик движется по списку синхронно. При включённом уменьшении движения
        заглушки неподвижны. При ошибке или пустом списке замените их
        сообщением.
      </Body>
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[300],
  },
  avatar: {
    height: avatarSize,
    width: avatarSize,
    borderRadius: semantic.dimension.borderRadius.max,
  },
  profileText: { flex: 1, gap: semantic.dimension.space[100] },
  lines: { flex: 1, gap: semantic.dimension.space[200] },
  line: { height: 12 },
  profileName: { width: '45%' },
  profileContact: { width: '70%' },
  orders: { gap: semantic.dimension.space[300] },
  order: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: semantic.dimension.space[300],
    padding: semantic.dimension.space[300],
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: semantic.dimension.borderRadius[400],
    borderColor: semantic.colorScheme.color.border.neutral.default,
  },
  orderImage: { height: 40, width: 56 },
  orderNumber: { width: '55%' },
  orderStatus: { width: '40%' },
}))
