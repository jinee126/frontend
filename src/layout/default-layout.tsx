import { useMemo, useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import { $accessToken } from '@/stores/access-token'
import { clearAuthUser } from '@/stores/auth-user'
import { signOutWithAmplify } from '@/api/amplify-auth'
import { getTokenExp, isTokenExpired } from '@/utils/common'
import { useGetMyMenus } from '@/queries/dashboard'
import { makeMenu } from '@/config/make-menu'
import NavMenu from './nav-menu'

export default function DefaultLayout() {
  const token = $accessToken.get()
  const exp = token ? getTokenExp(token) : null

  // 토큰이 없거나 만료됐으면 화면을 그리기 전에 로그인 페이지로 보낸다.
  if (!exp || isTokenExpired(exp)) {
    // 만료된(=stale) 토큰이 남아 있으면 세션을 정리(로그아웃)한 뒤 보낸다.
    if (token) {
      void signOutWithAmplify(false)
      clearAuthUser()
      $accessToken.set('')
    }
    return <Navigate to="/login" replace />
  }

  // Hook은 조건부 return 뒤에서 호출하면 안 되므로, 인증된 화면은 별도 컴포넌트로 분리한다.
  return <AuthedLayout />
}

function AuthedLayout() {
  const [isNavOpen, setIsNavOpen] = useState(true)
  const { data: myMenus } = useGetMyMenus()

  // 메뉴 응답에서 바로 계산되는 값이라 state + useEffect 대신 useMemo로 만든다.
  const menuList = useMemo(() => makeMenu(myMenus?.menus ?? []), [myMenus])

  const toggleNav = () => setIsNavOpen((prev) => !prev)

  return (
    <div className="default-layout">
      <NavMenu menuList={menuList} isOpen={isNavOpen} onToggleNav={toggleNav} />
      <Outlet />
    </div>
  )
}
