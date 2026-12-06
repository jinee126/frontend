import { api } from '@/api/axios'
import type { ApiResponse } from '@/types/api'
import type { Receiver } from '@/types/receiver'

// 수신자 전체 목록 조회. 수신자 선택 팝업에서 사용한다.
export function getReceivers() {
  return api.get<ApiResponse<Receiver[]>>('/receivers')
}
