import { Link, useLocation } from 'react-router'

export function SignInToAdd() {
  const location = useLocation()
  const params = new URLSearchParams({
    redirectTo: location.pathname + location.search,
  })

  return (
    <section className="shelf-controls" aria-label="Моя полиця">
      <Link to={`/login?${params}`} className="shelf-login-link">
        Додати на полицю
      </Link>
      <p>Щоб додати книжку на полицю, потрібно увійти.</p>
    </section>
  )
}
