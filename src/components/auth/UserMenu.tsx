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
    return <NavLink to="/login">Увійти</NavLink>
  }

  return (
    <div className="user-menu">
      <span>{user.name}</span>
      <button type="button" onClick={handleSignOut}>
        Вийти
      </button>
    </div>
  )
}
