import { LoginForm } from '../components/auth/LoginForm'
import { BookshelfIcon } from '../components/ui/BookshelfIcon'
import { PageTitle } from '../components/ui/PageTitle'

export function LoginPage() {
  return (
    <section className="centered-page">
      <div className="card centered-card">
        <div className="centered-icon">
          <BookshelfIcon />
        </div>
        <PageTitle title="Вхід" />
        <h1>Вхід</h1>
        <p>Увійдіть, щоб вести свою книжкову полицю.</p>
        <LoginForm />
        <p className="auth-hint">
          Тестовий вхід: <code>mariia</code> / <code>books2026</code>
        </p>
      </div>
    </section>
  )
}
