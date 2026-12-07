// 안내문구(ann/content) 도메인 타입

import type { Receiver } from '@/types/receiver'

export type ContentType = 'NOTICE' | 'POLICY' | 'SECURITY' | 'PRIVACY' | string

// 안내문구 단건 (조회/수정 초기값)
export type AnnContent = {
  id: number
  type: ContentType
  title: string
  content: string
  creator: string
}

// 안내문구 상세 (단건 조회 응답). 수정용 AnnContent에 수신자 목록이 더해진 형태.
export type AnnContentDetail = {
  id: number
  type: ContentType
  title: string
  content: string
  receivers: Receiver[]
}

// 안내문구 목록 항목 (리스트 화면 행 데이터).
// 백엔드 Page<AnnContent> content 요소. 대상/등록일시는 목록에서만 쓰인다.
export type AnnContentListItem = {
  id: number
  type: ContentType
  title: string
  target: string // 대상(수신 대상 표시 문자열)
  createdAt: string // 등록 일시
}

// 안내문구 생성/수정 요청.
// 백엔드 DTO(title, type, content, creator, receiverIds: List<Long>)와 동일한 형태.
export type AnnContentRequest = {
  title: string
  type: ContentType
  content: string
  creator: string
  receiverIds: number[]
}
