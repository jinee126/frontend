import { z } from 'zod'

// 안내문구 등록 폼 검증 스키마 (useAppForm validators용)
export const AnnContentSchema = z.object({
  title: z.string().min(1, '제목을 입력하세요.'),
  type: z.string().min(1, '유형을 선택하세요.'),
  content: z.string().min(1, '내용을 입력하세요.'),
  receivers: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        email: z.string(),
        recvYn: z.enum(['Y', 'N']),
      }),
    )
    .min(1, '수신자를 1명 이상 선택하세요.'),
})

export type AnnContentForm = z.infer<typeof AnnContentSchema>
