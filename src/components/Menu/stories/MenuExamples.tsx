import {
  IconBell,
  IconCheck,
  IconMail,
  IconPackage,
} from '@tabler/icons-react-native'
import { useState } from 'react'

import { MenuItem, MenuItemGroup, type MenuItemGroupProps } from '..'
import { Badge } from '../../Badge'

export const SectionItems = () => {
  const [section, setSection] = useState('shipments')

  return (
    <>
      <MenuItem
        Icon={IconPackage}
        selected={section === 'shipments'}
        title='Отправления'
        onPress={() => setSection('shipments')}
      />
      <MenuItem
        Icon={IconBell}
        accessibilityLabel='Уведомления, есть новые'
        badgeSeverity='danger'
        selected={section === 'notifications'}
        title='Уведомления'
        onPress={() => setSection('notifications')}
      />
      <MenuItem
        Icon={IconMail}
        accessibilityLabel='Сообщения, 3 непрочитанных'
        caption='Ответы службы поддержки'
        extra={<Badge severity='info'>3</Badge>}
        selected={section === 'messages'}
        title='Сообщения'
        onPress={() => setSection('messages')}
      />
    </>
  )
}

const SortOptions = ({ options }: { options: readonly string[] }) => {
  const [selected, setSelected] = useState(options[0])

  return options.map((title) => (
    <MenuItem
      SuffixIcon={selected === title ? IconCheck : undefined}
      key={title}
      selected={selected === title}
      title={title}
      onPress={() => setSelected(title)}
    />
  ))
}

export const SortGroups = ({
  title = 'Порядок',
  separator = true,
  showTitle = true,
}: Pick<MenuItemGroupProps, 'title' | 'separator'> & {
  readonly showTitle?: boolean
}) => (
  <>
    <MenuItemGroup title='Сортировка'>
      <SortOptions options={['По дате создания', 'По сумме заказа']} />
    </MenuItemGroup>
    <MenuItemGroup separator={separator} title={showTitle ? title : undefined}>
      <SortOptions options={['По убыванию', 'По возрастанию']} />
    </MenuItemGroup>
  </>
)
