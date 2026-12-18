import { NavLink, useNavigate } from 'react-router'
import { signOut, useUser } from '../../auth/session'

export function UserMenu() {
  const user = useUser()
  const navigate = useNavigate()

  function handleSignOut() {
    signOut()
    navigate('/')
  }

  if (!user) {
    return (
      <NavLink to="/login" className="button button-primary">
        Увійти
      </NavLink>
    )
  }

  return (
    <div className="user-menu">
      <span className="avatar" aria-hidden="true">
        {user.name.charAt(0)}
      </span>
      <span className="user-name">{user.name}</span>
      <button
        type="button"
        className="button button-ghost"
        onClick={handleSignOut}
      >
        Вийти
      </button>
    </div>
  )
}
