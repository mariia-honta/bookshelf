import { describe, expect, it } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../../test/server'
import { renderWithProviders } from '../../test/render'
import { shelfItems } from '../../test/shelfItems'
import { GoalForm } from './GoalForm'
import { GoalProgress } from './GoalProgress'
import { signIn } from '../../auth/session'

const SHELF_URL = `${import.meta.env.VITE_MOCKAPI_URL}/shelfItems`

describe('GoalForm', () => {
  it('зберігає нову ціль користувача в Jotai й localStorage, і прогрес оновлюється', async () => {
    const user = userEvent.setup()
    const year = new Date().getFullYear()
    server.use(http.get(SHELF_URL, () => HttpResponse.json(shelfItems)))
    await signIn('mariia', 'books2026')
    renderWithProviders(
      <>
        <GoalProgress />
        <GoalForm />
      </>,
    )

    expect(
      await screen.findByText(`Ціль на ${year}: 1 з 12`),
    ).toBeInTheDocument()

    const input = screen.getByLabelText(
      'Скільки книжок хочу прочитати цього року',
    )
    await user.clear(input)
    await user.type(input, '20')
    await user.click(screen.getByRole('button', { name: 'Зберегти ціль' }))

    expect(
      await screen.findByText(`Ціль на ${year}: 1 з 20`),
    ).toBeInTheDocument()
    expect(localStorage.getItem('readingGoals')).toBe('{"mariia":20}')
  })

  it('у кожного користувача своя ціль', async () => {
    const year = new Date().getFullYear()
    localStorage.setItem('readingGoals', JSON.stringify({ mariia: 20 }))
    server.use(http.get(SHELF_URL, () => HttpResponse.json(shelfItems)))
    await signIn('reader', 'books2026')
    renderWithProviders(<GoalProgress />)

    expect(
      await screen.findByText(`Ціль на ${year}: 1 з 12`),
    ).toBeInTheDocument()
  })
})
