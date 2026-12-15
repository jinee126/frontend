import { useStore } from '@nanostores/react'
import { useMutation } from '@tanstack/react-query'
import { useEffect } from 'react'
import { hasValidToken, signInWithAmplify, signOutWithAmplify } from '@/api/amplify-auth'
import { $accessToken } from '@/stores/access-token'
import { clearAuthUser } from '@/stores/auth-user'

type SignInParams = {
  userId: string
  password: string
}

export function useSignIn() {
  return useMutation({
    mutationFn: ({ userId, password }: SignInParams) => signInWithAmplify(userId, password),
  })
}

export function useSignOut() {
  return useMutation({ mutationFn: signOutWithAmplify })
}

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
