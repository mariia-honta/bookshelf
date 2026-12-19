import { Link } from 'react-router'
import { EmptyShelfIllustration } from '../components/ui/EmptyShelfIllustration'
import { PageTitle } from '../components/ui/PageTitle'

export function NotFoundPage() {
  return (
    <section className="centered-page">
      <div className="card centered-card">
        <EmptyShelfIllustration />
        <p className="not-found-code">404</p>
        <PageTitle title="Сторінку не знайдено" />
        <h1>Сторінку не знайдено</h1>
        <p>Такої адреси немає. Можливо, книжку перенесли на іншу полицю.</p>
        <Link to="/" className="button button-primary">
          Повернутися до пошуку
        </Link>
      </div>
    </section>
  )
}
