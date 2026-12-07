import { Link } from 'react-router'
import styles from './page-title-box.module.scss'

type Depth = { label: string; link?: string }

type Props = {
  depth1: Depth
  depth2?: Depth
  depth3?: Depth
}

// 페이지 상단 제목 + 브레드크럼 영역.
export default function PageTitleBox({ depth1, depth2, depth3 }: Props) {
  const depths = [depth1, depth2, depth3].filter((d): d is Depth => Boolean(d))

  return (
    <div className={styles.titleBox}>
      <h2 className={styles.title}>{depth1.label}</h2>

      <nav className={styles.breadcrumb} aria-label="breadcrumb">
        {depths.map((depth, i) => (
          <span key={`${depth.label}-${i}`} className={styles.crumb}>
            {depth.link ? <Link to={depth.link}>{depth.label}</Link> : <span>{depth.label}</span>}
            {i < depths.length - 1 && (
              <span className={styles.sep} aria-hidden>
                /
              </span>
            )}
          </span>
        ))}
      </nav>
    </div>
  )
}
