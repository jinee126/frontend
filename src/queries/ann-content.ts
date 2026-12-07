import { useMutation, useQuery } from '@tanstack/react-query'
import { createAnnContent, type GetAnnContentsParams, getAnnContents } from '@/api/ann-content'

// 안내문구 목록 조회 query. select로 PageResponse 본문까지 꺼내서 반환한다.
export function useGetAnnContents(params?: GetAnnContentsParams) {
  return useQuery({
    queryKey: ['ann-contents', params],
    queryFn: () => getAnnContents(params),
    // res.data = ApiResponse 본문, .data = Page(PageResponse)
    select: (res) => res.data.data,
  })
}

// 안내문구 생성 mutation
export function useCreateAnnContent() {
  return useMutation({ mutationFn: createAnnContent })
}
