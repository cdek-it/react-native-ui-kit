import { useState } from 'react'
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  View,
} from 'react-native'
import { StyleSheet } from 'react-native-unistyles'

import { overviewStyles } from '../../../../.storybook/overviewPreset'

import { Button } from '../../Button'
import { InputText } from '../../Input'
import { Body } from '../../Typography'

import { DialogActions } from '../DialogActions'
import { DialogComponent } from '../DialogComponent'
import { DialogHeader } from '../DialogHeader'

export const DialogInputExample = () => {
  const [visible, setVisible] = useState(false)
  const [comment, setComment] = useState('')
  const [draft, setDraft] = useState('')
  const close = () => setVisible(false)
  const open = () => {
    setDraft(comment)
    setVisible(true)
  }
  const save = () => {
    setComment(draft.trim())
    close()
  }

  return (
    <View style={overviewStyles.section}>
      <Button
        label={comment ? 'Изменить комментарий' : 'Добавить комментарий'}
        style={styles.trigger}
        variant='secondary'
        onPress={open}
      />
      {comment ? <Body paragraph>{comment}</Body> : null}
      <Modal
        transparent
        animationType='fade'
        visible={visible}
        onRequestClose={close}
      >
        <Pressable
          accessibilityElementsHidden
          accessible={false}
          importantForAccessibility='no-hide-descendants'
          style={styles.backdrop}
          onPress={close}
        />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          pointerEvents='box-none'
          style={styles.keyboard}
        >
          <View pointerEvents='box-none' style={styles.viewport}>
            <View
              accessibilityViewIsModal
              accessibilityLabel='Комментарий к заказу'
              accessible={false}
              role='dialog'
              style={styles.surface}
              onAccessibilityEscape={close}
            >
              <DialogComponent
                footer={
                  <DialogActions
                    actions={[{ key: 'done', label: 'Готово', onPress: save }]}
                  />
                }
                header={
                  <DialogHeader title='Комментарий к заказу' onClose={close} />
                }
              >
                <InputText
                  autoFocus
                  accessibilityLabel='Комментарий к заказу'
                  placeholder='Например, позвонить заранее'
                  returnKeyType='done'
                  value={draft}
                  onChangeText={setDraft}
                  onSubmitEditing={save}
                />
              </DialogComponent>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create(({ components, semantic }, rt) => ({
  trigger: { alignSelf: 'flex-start' },
  keyboard: { flex: 1 },
  viewport: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: semantic.dimension.size[450],
    paddingTop: Math.max(rt.insets.top, semantic.dimension.size[450]),
    paddingBottom: Math.max(rt.insets.bottom, semantic.dimension.size[450]),
  },
  surface: {
    width: '100%',
    maxWidth: semantic.dimension.size[1900],
    flexShrink: 1,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: components.dialog.extend.backdrop,
  },
}))
