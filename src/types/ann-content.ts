// 안내문구(ann/content) 도메인 타입

export type ContentType = 'NOTICE' | 'POLICY' | 'SECURITY' | 'PRIVACY' | string

// 안내문구 단건 (조회/수정 초기값)
export type AnnContent = {
  id: number
  type: ContentType
  title: string
  content: string
  creator: string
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
