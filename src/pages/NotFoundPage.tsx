import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <section>
      <h1>Сторінку не знайдено</h1>
      <p>
        Такої адреси немає. <Link to="/">Повернутися до пошуку</Link>
      </p>
    </section>
  )
}
