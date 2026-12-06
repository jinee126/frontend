import type { Receiver } from '@/types/receiver'

// 안내문구 등록/수정 폼 값
export interface NoticeFormValues {
  title: string
  // 유형 코드 (select-options의 value)
  type: string
  // 발송 대상 수신자 목록
  receivers: Receiver[]
  content: string
}
