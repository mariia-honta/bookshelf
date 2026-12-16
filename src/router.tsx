import { createBrowserRouter } from 'react-router'
import { Layout } from './components/layout/Layout'
import { SearchPage } from './pages/SearchPage'
import { BookPage } from './pages/BookPage'
import { ShelfPage } from './pages/ShelfPage'
import { NotFoundPage } from './pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: SearchPage },
      { path: 'books/:key', Component: BookPage },
      { path: 'shelf', Component: ShelfPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
