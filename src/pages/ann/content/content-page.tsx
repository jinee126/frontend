import { useState } from 'react'
import { useNavigate } from 'react-router'
import PageTitleBox from '@/components/page-title-box'
import TableWrapper from '@/components/table-wrapper'
import { Button } from '@/components/ui/button'
import { useGetAnnContents } from '@/queries/ann-content'
import ContentTableRow from './content-table-row'
import styles from './content-page.module.scss'

export default function ContentPage() {
  const navigate = useNavigate()

  // 선택된 행 id 목록 (일괄 삭제 등에 사용)
  const [selectedIds, setSelectedIds] = useState<number[]>([])

  const { data: pageData } = useGetAnnContents()
  const contents = pageData?.content ?? []

  const handleCheck = (id: number, checked: boolean) => {
    setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((v) => v !== id)))
  }

  const allChecked = contents.length > 0 && selectedIds.length === contents.length
  const handleCheckAll = (checked: boolean) => {
    setSelectedIds(checked ? contents.map((c) => c.id) : [])
  }

  return (
    <main>
      <div className="main-inner page">
        <PageTitleBox depth1={{ label: '안내문구' }} depth2={{ label: '안내문구' }} />

        <div className="bg-box mt-36">
          <div className={styles.tableTop}>
            <Button onClick={() => navigate('/ann/content/create')}>등록</Button>
          </div>

          <TableWrapper>
            <thead>
              <tr>
                <th style={{ width: '5%' }}>
                  <input
                    type="checkbox"
                    checked={allChecked}
                    onChange={(e) => handleCheckAll(e.target.checked)}
                    aria-label="전체 선택"
                  />
                </th>
                <th style={{ width: '8%' }}>No</th>
                <th style={{ width: '37%' }}>제목</th>
                <th style={{ width: '15%' }}>유형</th>
                <th style={{ width: '15%' }}>대상</th>
                <th style={{ width: '20%' }}>등록 일시</th>
              </tr>
            </thead>
            <tbody>
              {contents.length ? (
                contents.map((item, index) => (
                  <ContentTableRow
                    key={item.id}
                    index={index + 1}
                    data={item}
                    checked={selectedIds.includes(item.id)}
                    onCheckChange={(checked) => handleCheck(item.id, checked)}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={6} className={styles.noData}>
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </TableWrapper>
        </div>
      </div>
    </main>
  )
}
