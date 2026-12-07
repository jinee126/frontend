// 발신이력(ann/send-history) 도메인 타입

// 발신 상태. 성공/실패/대기 등. 서버 확장값을 허용하려고 string 유니온으로 둔다.
export type SendStatus = 'SUCCESS' | 'FAIL' | 'PENDING' | string

// 발신이력 목록 항목 (리스트 화면 행 데이터).
// 백엔드 Page<SendHistory> content 요소.
export type SendHistoryListItem = {
  id: number
  title: string // 발신 제목(안내문구 제목 등)
  receiver: string // 수신자(표시 문자열)
  channel: string // 발신 채널(SMS/EMAIL/PUSH 등)
  sentAt: string // 발신 일시
  status: SendStatus // 발신 상태
}
