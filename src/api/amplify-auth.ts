import { type AuthSession, fetchAuthSession, signIn, signOut } from 'aws-amplify/auth'
import { getTokenExp, isTokenExpired } from '@/utils/common'

export type AmplifyTokens = {
  accessToken: string
  session: AuthSession
}

// 세션을 자동 갱신하지 않고 저장된 토큰의 만료 시각만 확인한다.
export function hasValidToken(token: string): boolean {
  const exp = token ? getTokenExp(token) : null
  return !!exp && !isTokenExpired(exp)
}

// Amplify가 signIn 시점에 refreshToken까지 포함한 모든 토큰을 자체 storage(기본 localStorage)에 저장함.
// 우리는 refreshToken을 직접 다루지 않고, 필요한 accessToken/session만 꺼내서 씀.
export async function signInWithAmplify(userId: string, password: string): Promise<AmplifyTokens> {
  const doSignIn = () =>
    signIn({
      username: userId,
      password,
      options: {
        authFlowType: 'USER_PASSWORD_AUTH',
      },
    })

  try {
    await doSignIn()
  } catch (e) {
    // 이전 Amplify 세션이 storage에 남아 있으면 signIn이 거부된다.
    // 남은 세션을 정리하고 한 번만 다시 시도한다.
    if (e instanceof Error && e.name === 'UserAlreadyAuthenticatedException') {
      await signOut({ global: false })
      await doSignIn()
    } else {
      throw e
    }
  }

  const session = await fetchAuthSession()
  const accessToken = session.tokens?.accessToken?.toString()

  if (!accessToken) {
    throw new Error('토큰을 가져오지 못했습니다.')
  }

  return { accessToken, session }
}

// global: true로 주면 발급된 모든 디바이스의 세션을 한 번에 무효화함.
// 기본(false)은 현재 브라우저의 로컬 세션만 종료.
export async function signOutWithAmplify(global = false) {
  await signOut({ global })
}
