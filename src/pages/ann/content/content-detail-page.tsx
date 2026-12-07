import NoticeBadge from '@/components/notice-badge'
import PageTitleBox from '@/components/page-title-box'
import TableWrapper from '@/components/table-wrapper'
import type { ContentType } from '@/types/ann-content'
import type { Receiver } from '@/types/receiver'
import styles from './content-detail-page.module.scss'
import { NOTICE_TYPE_SELECT_OPTION } from './select-options'

// 상세 응답 형태(제목/유형/내용 + 대상 수신자 목록).
type AnnContentDetail = {
  id: number
  title: string
  type: ContentType
  content: string
  receivers: Receiver[]
}

// 화면 전용 더미 데이터. 후속으로 GET /ann/contents/{id} 연동 예정.
const DUMMY_CONTENT: AnnContentDetail = {
  id: 1,
  title: '서비스 정기 점검 안내',
  type: 'NOTICE',
  content: '<p>안녕하세요.</p><p>서비스 정기 점검이 예정되어 있어 안내드립니다.</p>',
  receivers: [
    { id: 1, name: '홍길동', email: 'hong@example.com', recvYn: 'Y' },
    { id: 2, name: '김철수', email: 'kim@example.com', recvYn: 'Y' },
    { id: 3, name: '이영희', email: 'lee@example.com', recvYn: 'Y' },
  ],
}

export default function ContentDetailPage() {
  const content = DUMMY_CONTENT

  const typeLabel =
    NOTICE_TYPE_SELECT_OPTION.find((o) => o.value === content.type)?.label ?? content.type

  // TODO: 백엔드 연동 시 DOMPurify 등으로 반드시 sanitize 후 렌더링할 것.
  const safeContent = content.content

  return (
    <main>
      <div className="main-inner page">
        <PageTitleBox
          depth1={{ label: '안내문구' }}
          depth2={{ label: '안내문구', link: '/ann/content' }}
          depth3={{ label: '상세' }}
        />

        <div className="bg-box mt-36">
          <TableWrapper>
            <tbody>
              <tr>
                <th>제목</th>
                <td>{content.title}</td>
              </tr>
              <tr>
                <th>유형</th>
                <td>
                  <NoticeBadge type={content.type || ''} label={typeLabel} />
                </td>
              </tr>
              <tr>
                <th>내용</th>
                <td>
                  {/* biome-ignore lint/security/noDangerouslySetInnerHtml: 더미 HTML 렌더링. 실데이터 연동 시 sanitize 필요. */}
                  <div
                    className={styles.content}
                    dangerouslySetInnerHTML={{ __html: safeContent }}
                  />
                </td>
              </tr>
              <tr>
                <th>대상</th>
                <td>
                  {content.receivers.length > 0 ? (
                    <ul className={styles.receivers}>
                      {content.receivers.map((receiver) => (
                        <li key={receiver.id} className={styles.receiver}>
                          <span className={styles.receiverName}>{receiver.name}</span>
                          <span className={styles.receiverEmail}>{receiver.email}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className={styles.empty}>지정된 수신자가 없습니다.</span>
                  )}
                </td>
              </tr>
            </tbody>
          </TableWrapper>
        </div>
      </div>
    </main>
  )
}
