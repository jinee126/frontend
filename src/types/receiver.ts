// tb_receiver(수신자) 도메인 타입
export interface Receiver {
  id: number
  name: string
  email: string
  // 알림 허용 여부(Y/N). N인 수신자는 안내문구 발송 대상으로 선택할 수 없다.
  recvYn: 'Y' | 'N'
}
