import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../test/server'
import { renderWithProviders } from '../test/render'
import { shelfItems } from '../test/shelfItems'
import { ShelfPage } from './ShelfPage'
import { signIn } from '../auth/session'

const SHELF_URL = `${import.meta.env.VITE_MOCKAPI_URL}/shelfItems`

describe('ShelfPage', () => {
  it('завантажує полицю користувача, рахує книжки за статусами й показує лише вибраний статус', async () => {
    const user = userEvent.setup()
    let requestedUser: string | null = null
    server.use(
      http.get(SHELF_URL, ({ request }) => {
        requestedUser = new URL(request.url).searchParams.get('userId')
        return HttpResponse.json(shelfItems)
      }),
    )
    await signIn('mariia', 'books2026')
    renderWithProviders(<ShelfPage />)

    const want = await screen.findByRole('button', {
      name: 'Хочу прочитати (1)',
    })
    const reading = screen.getByRole('button', { name: 'Читаю (1)' })
    expect(
      screen.getByRole('button', { name: 'Прочитано (1)' }),
    ).toBeInTheDocument()

    expect(requestedUser).toBe('mariia')
    expect(want).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('link', { name: 'Кайдашева сім’я' }),
    ).toBeInTheDocument()

    await user.click(reading)

    expect(reading).toHaveAttribute('aria-pressed', 'true')
    expect(want).toHaveAttribute('aria-pressed', 'false')
    const list = screen.getByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(1)
    expect(
      within(list).getByRole('link', { name: 'Лісова пісня' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('link', { name: 'Кайдашева сім’я' }),
    ).not.toBeInTheDocument()
  })
})
