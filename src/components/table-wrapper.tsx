import type { ReactNode } from 'react'
import styles from './table-wrapper.module.scss'

type Props = {
  children: ReactNode
}

// 상세/정보 테이블용 래퍼. children으로 <tbody>를 받아 <table>로 감싼다.
export default function TableWrapper({ children }: Props) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>{children}</table>
    </div>
  )
}
