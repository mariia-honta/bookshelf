import { describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import type { Review } from '../../types'
import { server } from '../../test/server'
import { renderWithProviders } from '../../test/render'
import { BookReviews } from './BookReviews'

const REVIEWS_URL = `${import.meta.env.VITE_MOCKAPI_URL}/reviews`

const reviews: Review[] = [
  {
    id: '1',
    workKey: 'OL1W',
    name: 'Марія',
    rating: 5,
    text: 'Дуже цікава книжка!',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: '2',
    workKey: 'OL1W',
    name: 'Олег',
    rating: 3,
    text: 'Непогано, але затягнуто.',
    createdAt: '2026-12-05T10:00:00.000Z',
  },
]

describe('BookReviews', () => {
  it('показує завантаження, а потім відгуки саме цієї книжки', async () => {
    let requestedKey: string | null = null
    server.use(
      http.get(REVIEWS_URL, ({ request }) => {
        requestedKey = new URL(request.url).searchParams.get('workKey')
        return HttpResponse.json(reviews)
      }),
    )
    renderWithProviders(<BookReviews workKey="OL1W" />)

    expect(screen.getByRole('status')).toHaveTextContent(
      'Завантажуємо відгуки…',
    )

    const list = await screen.findByRole('list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
    expect(within(list).getByText('Дуже цікава книжка!')).toBeInTheDocument()
    expect(within(list).getByLabelText('Оцінка 3 з 5')).toBeInTheDocument()
    expect(requestedKey).toBe('OL1W')
    expect(screen.queryByText('Завантажуємо відгуки…')).not.toBeInTheDocument()
  })

  it('коли відгуків немає (MockAPI відповідає 404), показує порожній стан', async () => {
    server.use(
      http.get(REVIEWS_URL, () =>
        HttpResponse.json('Not found', { status: 404 }),
      ),
    )
    renderWithProviders(<BookReviews workKey="OL1W" />)

    expect(
      await screen.findByText('Відгуків ще немає. Будьте першими!'),
    ).toBeInTheDocument()
  })

  it('при помилці сервера показує «Повторити», і повторний запит завантажує відгуки', async () => {
    const user = userEvent.setup()
    let requests = 0
    server.use(
      http.get(REVIEWS_URL, () => {
        requests += 1
        return requests === 1
          ? new HttpResponse(null, { status: 500 })
          : HttpResponse.json(reviews)
      }),
    )
    renderWithProviders(<BookReviews workKey="OL1W" />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('Не вдалося завантажити відгуки.')

    await user.click(within(alert).getByRole('button', { name: 'Повторити' }))

    expect(await screen.findByText('Дуже цікава книжка!')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(requests).toBe(2)
  })
})
