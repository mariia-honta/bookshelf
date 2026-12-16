import { Link } from 'react-router'
import { BookCover } from '../books/BookCover'
import { ShelfItemControls } from './ShelfItemControls'
import type { ShelfItem } from '../../types'

type ShelfListProps = {
  items: ShelfItem[]
}

export function ShelfList({ items }: ShelfListProps) {
  return (
    <ul className="shelf-list">
      {items.map((item) => (
        <li key={item.id}>
          <article className="shelf-item">
            <BookCover coverId={item.coverId} title={item.title} />
            <div className="shelf-item-info">
              <h2>
                <Link to={`/books/${item.workKey}`}>{item.title}</Link>
              </h2>
              <p>{item.authorName}</p>
              <div className="shelf-controls">
                <ShelfItemControls item={item} />
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  )
}
