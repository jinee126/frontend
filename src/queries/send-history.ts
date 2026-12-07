import { useQuery } from '@tanstack/react-query'
import { type GetSendHistoriesParams, getSendHistories } from '@/api/send-history'

// 발신이력 목록 조회 query. select로 PageResponse 본문까지 꺼내서 반환한다.
export function useGetSendHistories(params?: GetSendHistoriesParams) {
  return useQuery({
    queryKey: ['send-histories', params],
    queryFn: () => getSendHistories(params),
    // res.data = ApiResponse 본문, .data = Page(PageResponse)
    select: (res) => res.data.data,
  })
}
