import { useQuery } from '@tanstack/react-query'
import { getReceivers } from '@/api/receiver'

export function useGetReceivers() {
  return useQuery({
    queryKey: ['get-receivers'],
    queryFn: getReceivers,
    select: (data) => data.data.data,
  })
}
