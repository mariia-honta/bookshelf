import { Link, useLocation } from 'react-router'

export function SignInToAdd() {
  const location = useLocation()
  const params = new URLSearchParams({
    redirectTo: location.pathname + location.search,
  })

  return (
    <section className="shelf-panel" aria-labelledby="shelf-panel-title">
      <h2 id="shelf-panel-title" className="shelf-panel-title">
        Моя полиця
      </h2>
      <Link to={`/login?${params}`} className="button button-primary">
        Додати на полицю
      </Link>
      <p>Щоб додати книжку на полицю, потрібно увійти.</p>
    </section>
  )
}
