import { IconArrowBackUp, IconPackage } from '@tabler/icons-react-native'
import { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { Tabs, type TabsProps } from '..'
import { Badge } from '../../Badge'
import { Body, Title } from '../../Typography'

const orderTabs: TabsProps['items'] = [
  { key: 'orders', label: 'Заказы', Icon: IconPackage },
  {
    key: 'returns',
    label: 'Возвраты',
    Icon: IconArrowBackUp,
    accessibilityLabel: 'Возвраты, 3',
    badge: <Badge>3</Badge>,
  },
]

const scrollableTabs: TabsProps['items'] = [
  { key: 'overview', label: 'Обзор' },
  { key: 'orders', label: 'Заказы' },
  { key: 'returns', label: 'Возвраты' },
  { key: 'documents', label: 'Документы' },
  { key: 'history', label: 'История' },
  { key: 'settings', label: 'Настройки' },
]

type TabsExampleProps = Pick<
  TabsProps,
  'items' | 'layout' | 'scrollable' | 'showNavButtons'
> & { readonly title: string; readonly description: string }

const TabsExample = ({
  title,
  description,
  ...tabsProps
}: TabsExampleProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <View style={styles.example}>
      <View style={[styles.textColumn, styles.textBlock]}>
        <Title accessibilityRole='header' level='h4'>
          {title}
        </Title>
        <Body paragraph size='base'>
          {description}
        </Body>
      </View>
      <Tabs
        {...tabsProps}
        activeIndex={activeIndex}
        contentContainerStyle={styles.listInsets}
        onChange={setActiveIndex}
      />
    </View>
  )
}

const usageRules = [
  {
    title: 'Вкладки для разделов одного уровня',
    description:
      'Используйте вкладки для переключения между разделами в одной области экрана. Не используйте их для пошагового процесса.',
  },
  {
    title: 'Вкладки без вложенности',
    description:
      'Если внутри вкладки есть подразделы, выделите их заголовками.',
  },
  {
    title: 'Названия в одно-два слова',
    description:
      'Пишите в одном стиле, например «Обзор», «История», «Настройки». Избегайте длинных команд вроде «Перейти к настройкам аккаунта».',
  },
  {
    title: 'Бейдж для количества или статуса',
    description:
      'Покажите «3», если в разделе три новых заказа, или «Новое», если в нём появилось обновление.',
  },
]

export const TabsOverview = () => (
  <ScrollView contentContainerStyle={styles.content}>
    <View style={[styles.textColumn, styles.intro]}>
      <Body paragraph>
        Вкладки переключают разделы на одном экране. Под выбранной вкладкой
        показывается её содержимое.
      </Body>
      <View style={styles.note}>
        <Body size='base' weight='bold'>
          Прокрутка внутри вкладки
        </Body>
        <Body paragraph size='base'>
          При возвращении во вкладку её содержимое открывается заново. По
          умолчанию прокрутка внутри вкладки сбрасывается к началу.
        </Body>
      </View>
    </View>

    <View style={styles.section}>
      <TabsExample
        description='Вкладки делят всю ширину поровну.'
        items={orderTabs}
        layout='equal'
        title='На всю ширину'
      />
      <TabsExample
        scrollable
        description='Ширина зависит от содержимого вкладки. Проведите по ленте вбок, чтобы увидеть остальные.'
        items={scrollableTabs}
        title='Прокрутка, ширина по содержимому'
      />
      <TabsExample
        scrollable
        showNavButtons
        description='Стрелки можно включить. Они появятся, когда вкладки не помещаются.'
        items={scrollableTabs}
        title='Прокрутка со стрелками'
      />
      <TabsExample
        scrollable
        description='Все вкладки одной ширины, даже если названия разной длины.'
        items={scrollableTabs}
        layout='equal'
        title='Прокрутка, одинаковая ширина'
      />
    </View>

    <View style={[styles.textColumn, styles.section]}>
      <Title accessibilityRole='header' level='h2'>
        Как использовать
      </Title>
      {usageRules.map(({ title, description }) => (
        <View key={title} style={styles.textBlock}>
          <Title accessibilityRole='header' level='h4'>
            {title}
          </Title>
          <Body paragraph size='base'>
            {description}
          </Body>
        </View>
      ))}
    </View>
  </ScrollView>
)

const styles = StyleSheet.create(({ semantic }, rt) => ({
  content: {
    paddingTop: semantic.dimension.space[400],
    paddingBottom: semantic.dimension.space[800],
    gap: semantic.dimension.space[800],
  },
  textColumn: {
    alignSelf: 'center',
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: semantic.dimension.space[400],
  },
  intro: { gap: semantic.dimension.space[400] },
  section: { gap: semantic.dimension.space[500] },
  example: { gap: semantic.dimension.space[200] },
  listInsets: { paddingHorizontal: semantic.dimension.space[400] },
  textBlock: { gap: semantic.dimension.space[100] },
  note: {
    gap: semantic.dimension.space[100],
    padding: semantic.dimension.space[300],
    backgroundColor:
      rt.themeName === 'dark'
        ? semantic.colorScheme.color.bg.surface.default.default
        : semantic.colorScheme.color.bg.neutral.weak.default,
    borderRadius: semantic.dimension.borderRadius[200],
  },
}))
