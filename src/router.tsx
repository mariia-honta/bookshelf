import { createBrowserRouter } from 'react-router'
import { Layout } from './components/layout/Layout'
import { SearchPage } from './pages/SearchPage'
import { BookPage } from './pages/BookPage'
import { ShelfPage } from './pages/ShelfPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { guestOnly, requireUser } from './auth/middleware'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: SearchPage },
      { path: 'books/:key', Component: BookPage },
      { path: 'login', middleware: [guestOnly], Component: LoginPage },
      {
        middleware: [requireUser],
        children: [{ path: 'shelf', Component: ShelfPage }],
      },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
