import { useNavigate } from 'react-router'
import NoticeBadge from '@/components/notice-badge'
import type { AnnContentListItem } from '@/types/ann-content'
import styles from './content-page.module.scss'
import { NOTICE_TYPE_SELECT_OPTION } from './select-options'

type ContentTableRowProps = {
  index: number
  data: AnnContentListItem
  checked: boolean
  onCheckChange: (checked: boolean) => void
}

// 안내문구 목록의 한 행. 행 클릭 시 상세로 이동하고, 체크박스 셀은 이동을 막는다.
export default function ContentTableRow({ index, data, checked, onCheckChange }: ContentTableRowProps) {
  const navigate = useNavigate()

  const typeLabel =
    NOTICE_TYPE_SELECT_OPTION.find((o) => o.value === data.type)?.label ?? data.type

  return (
    <tr className={styles.clickableRow} onClick={() => navigate(`/ann/content/detail/${data.id}`)}>
      <td className={styles.center} onClick={(e) => e.stopPropagation()}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onCheckChange(e.target.checked)}
          aria-label={`${data.title} 선택`}
        />
      </td>
      <td className={styles.center}>{index}</td>
      <td>{data.title}</td>
      <td className={styles.center}>
        <NoticeBadge type={data.type || ''} label={typeLabel} />
      </td>
      <td className={styles.center}>{data.target}</td>
      <td className={styles.center}>{data.createdAt}</td>
    </tr>
  )
}
