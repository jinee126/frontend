import cn from 'classnames'
import styles from './notice-badge.module.scss'

type Props = {
  // 안내문구 유형 코드(NOTICE/PRIVACY/SECURITY/POLICY 등)
  type: string
  // 화면에 표시할 라벨
  label: string
}

// 안내문구 유형 뱃지. type에 따라 색상 클래스가 달라진다.
export default function NoticeBadge({ type, label }: Props) {
  return <span className={cn(styles.badge, styles[type.toLowerCase()])}>{label}</span>
}
