import PageTitleBox from '@/components/page-title-box'
import TableWrapper from '@/components/table-wrapper'
import { useGetSendHistories } from '@/queries/send-history'
import type { SendStatus } from '@/types/send-history'
import styles from './send-history-page.module.scss'

// 발신 상태 코드 → 표시 라벨
const STATUS_LABEL: Record<string, string> = {
  SUCCESS: '성공',
  FAIL: '실패',
  PENDING: '대기',
}

function statusLabel(status: SendStatus) {
  return STATUS_LABEL[status] ?? status
}

// 발신이력관리. 조회 전용 리스트라 행 컴포넌트를 분리하지 않고 한 화면에 담는다.
export default function SendHistoryPage() {
  const { data: pageData } = useGetSendHistories()
  const histories = pageData?.content ?? []

  return (
    <main>
      <div className="main-inner page">
        <PageTitleBox depth1={{ label: '안내문구' }} depth2={{ label: '발신이력관리' }} />

        <div className="bg-box mt-36">
          <TableWrapper>
            <thead>
              <tr>
                <th style={{ width: '8%' }}>No</th>
                <th style={{ width: '32%' }}>제목</th>
                <th style={{ width: '20%' }}>수신자</th>
                <th style={{ width: '12%' }}>발신채널</th>
                <th style={{ width: '18%' }}>발신일시</th>
                <th style={{ width: '10%' }}>상태</th>
              </tr>
            </thead>
            <tbody>
              {histories.length ? (
                histories.map((item, index) => (
                  <tr key={item.id}>
                    <td className={styles.center}>{index + 1}</td>
                    <td>{item.title}</td>
                    <td className={styles.center}>{item.receiver}</td>
                    <td className={styles.center}>{item.channel}</td>
                    <td className={styles.center}>{item.sentAt}</td>
                    <td className={styles.center}>{statusLabel(item.status)}</td>
                  </tr>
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
