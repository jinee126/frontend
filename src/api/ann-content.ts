import { api } from '@/api/axios'
import type {
  AnnContent,
  AnnContentDetail,
  AnnContentListItem,
  AnnContentRequest,
} from '@/types/ann-content'
import type { ApiResponse, PageResponse } from '@/types/api'

// 안내문구 목록 조회 파라미터 (Spring Pageable)
export type GetAnnContentsParams = {
  page?: number
  size?: number
}

// 안내문구 목록 조회. 응답은 ApiResponse<Page<AnnContentListItem>> (목록은 data.content)
export function getAnnContents(params?: GetAnnContentsParams) {
  return api.get<ApiResponse<PageResponse<AnnContentListItem>>>('/ann/contents', { params })
}

// 안내문구 단건 상세 조회. 응답은 ApiResponse<AnnContentDetail> (수신자 목록 포함)
export function getAnnContent(id: number) {
  return api.get<ApiResponse<AnnContentDetail>>(`/ann/contents/${id}`)
}

// 안내문구 생성
export function createAnnContent(payload: AnnContentRequest) {
  return api.post<ApiResponse<AnnContent>>('/ann/contents', payload)
}
