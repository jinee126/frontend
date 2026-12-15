import { useStore } from '@nanostores/react'
import { useEffect } from 'react'
import { hasValidToken, signOutWithAmplify } from '@/api/amplify-auth'
import { $accessToken } from '@/stores/access-token'
import { clearAuthUser } from '@/stores/auth-user'

export function useHasValidToken() {
  const token = useStore($accessToken)
  const valid = hasValidToken(token)

  useEffect(() => {
    // 다른 탭에서 새로 로그인한 경우 새 세션을 지우지 않는다.
    if (!token || valid || $accessToken.get() !== token) return

    $accessToken.set('')
    clearAuthUser()
    void signOutWithAmplify(false).catch((error) => console.warn('Amplify signOut 실패', error))
  }, [token, valid])

  return valid
}
