import { useMemo, useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import { useHasValidToken } from '@/hooks/use-has-valid-token'
import { useGetMyMenus } from '@/queries/dashboard'
import { makeMenu } from '@/config/make-menu'
import NavMenu from './nav-menu'

export default function DefaultLayout() {
  const authenticated = useHasValidToken()
  if (!authenticated) {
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
