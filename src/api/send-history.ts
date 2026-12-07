import { api } from '@/api/axios'
import type { ApiResponse, PageResponse } from '@/types/api'
import type { SendHistoryListItem } from '@/types/send-history'

// 발신이력 목록 조회 파라미터 (Spring Pageable)
export type GetSendHistoriesParams = {
  page?: number
  size?: number
}

// 발신이력 목록 조회. 응답은 ApiResponse<Page<SendHistoryListItem>> (목록은 data.content)
export function getSendHistories(params?: GetSendHistoriesParams) {
  return api.get<ApiResponse<PageResponse<SendHistoryListItem>>>('/ann/send-histories', { params })
}
