/** biome-ignore-all lint/a11y/noStaticElementInteractions: 오버레이 클릭으로 모달을 닫기 위함 */
import type { ReactNode } from 'react'
import styles from '@/components/ui/popup.module.scss'

type ModalProps = {
  onClose: () => void
  // 하단 버튼 영역 (예: 취소 / 확인)
  buttons: ReactNode
  children: ReactNode
  header: string
  // popContent에 덧붙일 레이아웃 변형 클래스 (side, toast 등)
  className?: string
}

export default function Modal({ onClose, buttons, children, header, className }: ModalProps) {
  return (
    <div className={`${styles.popWrap} ${styles.active}`} onClick={onClose}>
      <div
        className={`${styles.popContent} ${className ?? ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <p className={styles.popHead}>
          <span>{header}</span>
          <button type="button" onClick={onClose} aria-label="닫기" />
        </p>
        <div className={styles.popCon}>{children}</div>
        <div className={styles.btnWrap}>{buttons}</div>
      </div>
    </div>
  )
}
