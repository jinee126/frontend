import { useQuery } from '@tanstack/react-query'
import { getReceivers } from '@/api/receiver'

export function useGetReceivers() {
  return useQuery({
    queryKey: ['get-receivers'],
    queryFn: getReceivers,
    // res.data = ApiResponse 본문, .data = Page, .content = Receiver[]
    select: (res) => res.data.data.content,
  })
}
