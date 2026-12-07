import { queryOptions, useMutation, useQuery, useSuspenseQuery } from '@tanstack/react-query'
import {
  createAnnContent,
  getAnnContent,
  type GetAnnContentsParams,
  getAnnContents,
} from '@/api/ann-content'

// 안내문구 목록 조회 query. select로 PageResponse 본문까지 꺼내서 반환한다.
export function useGetAnnContents(params?: GetAnnContentsParams) {
  return useQuery({
    queryKey: ['ann-contents', params],
    queryFn: () => getAnnContents(params),
    // res.data = ApiResponse 본문, .data = Page(PageResponse)
    select: (res) => res.data.data,
  })
}

// 안내문구 상세 조회 queryOptions.
// 훅/프리패치(ensureQueryData) 양쪽에서 재사용하려고 분리해 둔다.
export function annContentQuery(id: number) {
  return queryOptions({
    queryKey: ['ann-content', id],
    queryFn: () => getAnnContent(id),
    select: (res) => res.data.data,
  })
}

// 안내문구 상세 조회(Suspense). 데이터가 준비될 때까지 상위 <Suspense> fallback이 표시되고,
// 반환되는 data는 항상 존재하므로 호출부에서 옵셔널 체이닝이 필요 없다.
export function useGetAnnContent(id: number) {
  return useSuspenseQuery(annContentQuery(id))
}

// 안내문구 생성 mutation
export function useCreateAnnContent() {
  return useMutation({ mutationFn: createAnnContent })
}
