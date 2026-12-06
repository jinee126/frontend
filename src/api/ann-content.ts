import { api } from '@/api/axios'
import type { AnnContent, AnnContentRequest } from '@/types/ann-content'
import type { ApiResponse } from '@/types/api'

// 안내문구 생성
export function createAnnContent(payload: AnnContentRequest) {
  return api.post<ApiResponse<AnnContent>>('/ann/contents', payload)
}
