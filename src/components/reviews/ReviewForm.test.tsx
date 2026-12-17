import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../../test/server'
import { renderWithProviders } from '../../test/render'
import { ReviewForm } from './ReviewForm'

const REVIEWS_URL = `${import.meta.env.VITE_MOCKAPI_URL}/reviews`

describe('ReviewForm', () => {
  it('після надсилання порожньої форми показує помилки біля полів і не надсилає запит', async () => {
    const user = userEvent.setup()
    let requests = 0
    server.use(
      http.post(REVIEWS_URL, () => {
        requests += 1
        return HttpResponse.json({}, { status: 201 })
      }),
    )
    renderWithProviders(<ReviewForm workKey="OL1W" />)

    await user.click(screen.getByRole('button', { name: 'Надіслати' }))

    const name = screen.getByLabelText('Ім’я')
    const text = screen.getByLabelText('Відгук')
    expect(name).toBeInvalid()
    expect(name).toHaveAccessibleDescription(
      'Ім’я має містити щонайменше 2 символи',
    )
    expect(text).toBeInvalid()
    expect(text).toHaveAccessibleDescription(
      'Відгук має містити щонайменше 10 символів',
    )
    expect(requests).toBe(0)
  })

  it('надсилає відгук, показує подяку й очищує форму', async () => {
    const user = userEvent.setup()
    let sentBody: unknown = null
    server.use(
      http.post(REVIEWS_URL, async ({ request }) => {
        sentBody = await request.json()
        return HttpResponse.json(
          {
            id: '1',
            workKey: 'OL1W',
            name: 'Марія',
            rating: 4,
            text: 'Дуже цікава книжка!',
            createdAt: '2026-12-17T10:00:00.000Z',
          },
          { status: 201 },
        )
      }),
    )
    renderWithProviders(<ReviewForm workKey="OL1W" />)

    await user.type(screen.getByLabelText('Ім’я'), 'Марія')
    await user.selectOptions(screen.getByLabelText('Оцінка'), '4')
    await user.type(screen.getByLabelText('Відгук'), 'Дуже цікава книжка!')
    await user.click(screen.getByRole('button', { name: 'Надіслати' }))

    expect(
      await screen.findByText('Дякуємо! Відгук додано.'),
    ).toBeInTheDocument()
    expect(sentBody).toMatchObject({
      workKey: 'OL1W',
      name: 'Марія',
      rating: 4,
      text: 'Дуже цікава книжка!',
    })
    expect(screen.getByLabelText('Ім’я')).toHaveValue('')
    expect(screen.getByLabelText('Відгук')).toHaveValue('')
  })

  it('показує помилку, якщо сервер не прийняв відгук', async () => {
    const user = userEvent.setup()
    server.use(
      http.post(REVIEWS_URL, () => new HttpResponse(null, { status: 500 })),
    )
    renderWithProviders(<ReviewForm workKey="OL1W" />)

    await user.type(screen.getByLabelText('Ім’я'), 'Марія')
    await user.type(screen.getByLabelText('Відгук'), 'Дуже цікава книжка!')
    await user.click(screen.getByRole('button', { name: 'Надіслати' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Не вдалося надіслати відгук. Спробуйте ще раз.',
    )
    expect(screen.getByLabelText('Ім’я')).toHaveValue('Марія')
  })
})
