import { IconUser } from '@tabler/icons-react-native'
import { type ImageSourcePropType, ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { StoryLink } from '../../../../.storybook/StoryLink'
import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Badge } from '../../Badge'
import { Body, Caption, Title } from '../../Typography'

import { Avatar } from '../Avatar'

export const AvatarOverview = ({
  imageSource,
}: {
  readonly imageSource: ImageSourcePropType
}) => (
  <ScrollView
    contentContainerStyle={[overviewStyles.content, overviewStyles.sections]}
  >
    <View style={overviewStyles.column}>
      <Body paragraph>
        Аватар помогает узнать человека или команду. Чтобы по нажатию открывался
        профиль, задайте действие контейнеру аватара.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Изображение, инициалы и иконка
      </Title>
      <View style={styles.row}>
        <View style={styles.example}>
          <Avatar
            aria-label='Команда поддержки'
            source={imageSource}
            type='image'
          />
          <Caption style={overviewStyles.note}>Логотип</Caption>
        </View>
        <View style={styles.example}>
          <Avatar aria-label='Анна Котова' type='label'>
            ак
          </Avatar>
          <Caption style={overviewStyles.note}>Инициалы</Caption>
        </View>
        <View style={styles.example}>
          <Avatar Icon={IconUser} aria-label='Гость' type='icon' />
          <Caption style={overviewStyles.note}>Иконка</Caption>
        </View>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Изображение заполняет аватар и может обрезаться по краям. Если оно не
        загрузилось, приложение может показать инициалы или иконку. Инициалы
        всегда заглавные, лишние символы обрезаются без многоточия.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Размер и форма
      </Title>
      <View style={styles.row}>
        <View style={styles.example}>
          <Avatar type='label'>АК</Avatar>
          <Caption style={overviewStyles.note}>base</Caption>
        </View>
        <View style={styles.example}>
          <Avatar shape='square' size='large' type='label'>
            АК
          </Avatar>
          <Caption style={overviewStyles.note}>large</Caption>
        </View>
        <View style={styles.example}>
          <Avatar size='xlarge' type='label'>
            АК
          </Avatar>
          <Caption style={overviewStyles.note}>xlarge</Caption>
        </View>
        <View style={styles.example}>
          <Avatar shape='square' size={64} type='label'>
            АК
          </Avatar>
          <Caption style={overviewStyles.note}>Свой размер</Caption>
        </View>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        По умолчанию аватар круглый, размера base. Для обеих форм можно задать
        свой размер. Обводка проходит снаружи.
      </Body>
    </View>

    <View style={[overviewStyles.column, overviewStyles.section]}>
      <Title accessibilityRole='header' level='h4'>
        Бейдж
      </Title>
      <View style={styles.badgeRow}>
        <View style={styles.example}>
          <Avatar
            aria-label='Команда поддержки, 1 непрочитанное сообщение'
            badge={<Badge severity='danger'>1</Badge>}
            source={imageSource}
            type='image'
          />
          <Caption style={overviewStyles.note}>Сообщения</Caption>
        </View>
        <View style={styles.example}>
          <Avatar
            aria-label='Михаил Серов, в сети'
            badge={<Badge dot severity='success' />}
            shape='square'
            type='label'
          >
            МС
          </Avatar>
          <Caption style={overviewStyles.note}>В сети</Caption>
        </View>
      </View>
      <Body paragraph size='base' style={overviewStyles.note}>
        Бейдж выступает за правый верхний край аватара. Оставьте для него место
        и укажите важные события в доступном имени.
      </Body>
      <StoryLink isStandalone label='Размеры и цвета Badge' to='Badge' />
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }) => ({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: semantic.dimension.space[500],
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: semantic.dimension.space[500],
    paddingTop: semantic.dimension.space[300],
  },
  example: { alignItems: 'center', gap: semantic.dimension.space[200] },
}))
