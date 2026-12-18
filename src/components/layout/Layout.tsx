import { Link, NavLink, Outlet } from 'react-router'
import { UserMenu } from '../auth/UserMenu'
import { BookshelfIcon } from '../ui/BookshelfIcon'

export function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <BookshelfIcon />
            Книжкова полиця
          </Link>
          <nav className="nav" aria-label="Головна навігація">
            <NavLink to="/" end>
              Пошук
            </NavLink>
            <NavLink to="/shelf">Моя полиця</NavLink>
          </nav>
          <div className="header-right">
            <UserMenu />
          </div>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>
          Дані про книжки:{' '}
          <a href="https://openlibrary.org" target="_blank" rel="noreferrer">
            Open Library
          </a>
        </p>
      </footer>
    </div>
  )
}
