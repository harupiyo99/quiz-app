import { useLayoutEffect, useRef } from 'react'

type Props = {
  message: string
  onConfirm: () => void
  onCancel: () => void
}

/** 表示したいときだけマウントして使う確認モーダル */
export function ConfirmDialog({ message, onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)

  // DOM から外れる前に close() し、開く前のフォーカス位置へ戻す
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    cancelRef.current?.focus()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby="confirm-message"
      onCancel={(event) => {
        // Esc キー。閉じる処理は親の状態に任せる
        event.preventDefault()
        onCancel()
      }}
    >
      <p id="confirm-message">{message}</p>
      <div className="actions">
        <button type="button" className="button-secondary" onClick={onConfirm}>
          はい
        </button>
        <button
          ref={cancelRef}
          type="button"
          className="button-primary"
          onClick={onCancel}
        >
          いいえ
        </button>
      </div>
    </dialog>
  )
}
