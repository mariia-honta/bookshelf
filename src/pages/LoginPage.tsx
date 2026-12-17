import { LoginForm } from '../components/auth/LoginForm'

export function LoginPage() {
  return (
    <section>
      <h1>Вхід</h1>
      <p>Увійдіть, щоб вести свою книжкову полицю.</p>
      <LoginForm />
    </section>
  )
}
