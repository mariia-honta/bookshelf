import { Link, NavLink, Outlet } from 'react-router'

export function Layout() {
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
      </header>
      <main className="main">
        <Outlet />
      </main>
    </>
  )
}
