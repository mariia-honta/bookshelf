import { Link, NavLink, Outlet } from 'react-router'
import { useUser } from '../../auth/session'
import { GoalProgress } from '../goal/GoalProgress'
import { UserMenu } from '../auth/UserMenu'

export function Layout() {
  const user = useUser()

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          Книжкова полиця
        </Link>
        <nav aria-label="Головна навігація">
          <NavLink to="/" end>
            Пошук
          </NavLink>
          <NavLink to="/shelf">Моя полиця</NavLink>
        </nav>
        {user && <GoalProgress />}
        <UserMenu />
      </header>
      <main className="main">
        <Outlet />
      </main>
    </>
  )
}
