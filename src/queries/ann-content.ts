import { useMutation } from '@tanstack/react-query'
import { createAnnContent } from '@/api/ann-content'

// 안내문구 생성 mutation
export function useCreateAnnContent() {
  return useMutation({ mutationFn: createAnnContent })
}
