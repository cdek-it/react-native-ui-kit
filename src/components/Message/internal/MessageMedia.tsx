import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
} from '@tabler/icons-react-native'
import { Image, View } from 'react-native'

import { SvgUniversal } from '../../../utils/SvgUniversal'

import type { MessageProps } from '../Message'
import { styles } from '../Message.styles'
import { type MessageSeverity, severityKey } from '../constants'
import { TestId } from '../testIds'

interface MessageMediaProps extends Pick<MessageProps, 'imageSource' | 'Icon'> {
  readonly severity: MessageSeverity
}

const icons = {
  secondary: IconInfoCircle,
  info: IconInfoCircle,
  success: IconCircleCheck,
  warning: IconAlertTriangle,
  danger: IconAlertCircle,
}

export const MessageMedia = ({
  severity,
  imageSource,
  Icon = icons[severity],
}: MessageMediaProps) => (
  <View
    accessibilityElementsHidden
    accessible={false}
    importantForAccessibility='no-hide-descendants'
    style={styles.icon}
    testID={TestId.Icon}
  >
    {imageSource === undefined ? (
      <SvgUniversal
        source={Icon}
        uniProps={({ components: { message } }) => ({
          width: message.icon.size,
          height: message.icon.size,
          color: message.colorScheme[severityKey[severity]].iconColor,
        })}
      />
    ) : (
      <Image source={imageSource} style={styles.image} />
    )}
  </View>
)
