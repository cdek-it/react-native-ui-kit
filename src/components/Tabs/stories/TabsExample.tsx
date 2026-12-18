import {
  IconArchive,
  IconArrowBackUp,
  IconFileText,
  IconPackage,
  IconPencil,
  IconReceipt,
} from '@tabler/icons-react-native'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { TabPanel, Tabs, type TabsProps } from '..'
import { Body } from '../../Typography'

export const orderTabs = [
  {
    key: 'active',
    label: 'В пути',
    longLabel: 'Заказы в пути',
    Icon: IconPackage,
    testID: 'ActiveOrdersTabButton',
    content: 'Заказ № 1254 привезут сегодня с 14:00 до 16:00.',
  },
  {
    key: 'archive',
    label: 'Получены',
    longLabel: 'Полученные заказы',
    Icon: IconArchive,
    testID: 'ArchiveOrdersTabButton',
    content: 'Заказ № 1231 выдан в пункте на Лесной улице.',
  },
  {
    key: 'returns',
    label: 'Возвраты',
    longLabel: 'Возвраты товаров',
    Icon: IconArrowBackUp,
    content: 'Возврат № 317 отправлен продавцу.',
  },
  {
    key: 'drafts',
    label: 'Черновики',
    longLabel: 'Черновики отправлений',
    Icon: IconPencil,
    content: 'Для отправки посылки в Казань укажите получателя.',
  },
  {
    key: 'documents',
    label: 'Документы',
    longLabel: 'Накладные и акты',
    Icon: IconFileText,
    content: 'Накладная по заказу № 1254 готова к скачиванию.',
  },
  {
    key: 'payments',
    label: 'Платежи',
    longLabel: 'История платежей',
    Icon: IconReceipt,
    content: 'Доставка заказа № 1254 оплачена картой.',
  },
]

export type ExampleTab = TabsProps['items'][number] & {
  readonly content: string
}

type TabsExampleProps = Pick<
  TabsProps,
  | 'activeIndex'
  | 'layout'
  | 'scrollable'
  | 'minTabWidth'
  | 'showNavButtons'
  | 'navButtonBackgroundColor'
  | 'disabled'
  | 'onChange'
> & { readonly items: ExampleTab[]; readonly withCustomSpacing?: boolean }

export const TabsExample = ({
  activeIndex,
  items,
  withCustomSpacing,
  ...props
}: TabsExampleProps) => (
  <View style={styles.example}>
    <Tabs
      {...props}
      activeIndex={activeIndex}
      contentContainerStyle={
        withCustomSpacing
          ? styles.customList
          : !(props.scrollable && props.showNavButtons) && styles.list
      }
      items={items.map(({ content, ...item }) => item)}
      style={
        props.scrollable && props.showNavButtons
          ? styles.surface(props.navButtonBackgroundColor)
          : undefined
      }
      tabStyle={withCustomSpacing ? styles.customTab : undefined}
    />
    {items.map(({ key, content }, index) => (
      <TabPanel
        activeIndex={activeIndex}
        index={index}
        key={key}
        style={withCustomSpacing ? styles.customPanel : undefined}
      >
        <Body paragraph>{content}</Body>
      </TabPanel>
    ))}
  </View>
)

const styles = StyleSheet.create(({ components, semantic }) => ({
  surface: (color?: string) => ({
    backgroundColor: color ?? components.tabs.navButton.background,
  }),
  example: { gap: semantic.dimension.space[50] },
  list: { paddingHorizontal: semantic.dimension.space[400] },
  customTab: { paddingHorizontal: semantic.dimension.space[200] },
  customPanel: { padding: semantic.dimension.space[600] },
  customList: {
    paddingHorizontal: semantic.dimension.space[600],
    columnGap: semantic.dimension.space[200],
  },
}))
