export interface ApiResponse<T> {
  data: T
  message: string
  status: number
}

// 페이지 응답(Spring Page). ApiResponse의 data로 감싸여 내려오고, 목록은 content에 있다.
export interface PageResponse<T> {
  content: T[]
  pageNumber: number
  totalElements: number
  totalPages: number
  currentPage: number
}
