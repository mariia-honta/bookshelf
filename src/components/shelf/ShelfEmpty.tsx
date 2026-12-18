import { Link } from 'react-router'
import { EmptyShelfIllustration } from '../ui/EmptyShelfIllustration'

type ShelfEmptyProps = {
  text: string
}

export function ShelfEmpty({ text }: ShelfEmptyProps) {
  return (
    <div className="shelf-empty">
      <EmptyShelfIllustration />
      <p className="empty">{text}</p>
      <Link to="/" className="button button-primary">
        Знайти книжки
      </Link>
    </div>
  )
}
