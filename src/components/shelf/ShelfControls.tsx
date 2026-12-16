import { useShelfItem } from '../../queries/shelf'
import type { BookDetails } from '../../types'
import { AddToShelfButtons } from './AddToShelfButtons'
import { ErrorMessage, Loading } from '../ui/QueryStatus'
import { ShelfItemControls } from './ShelfItemControls'

type ShelfControlsProps = {
  book: BookDetails
}

export function ShelfControls({ book }: ShelfControlsProps) {
  const shelfItem = useShelfItem(book.key)

  if (shelfItem.isPending) {
    return <Loading text="Перевіряємо полицю…" />
  }
  if (shelfItem.isError) {
    return (
      <ErrorMessage
        text="Не вдалося завантажити полицю."
        onRetry={() => shelfItem.refetch()}
      />
    )
  }

  return (
    <section className="shelf-controls" aria-label="Моя полиця">
      {shelfItem.data === null ? (
        <AddToShelfButtons book={book} />
      ) : (
        <ShelfItemControls item={shelfItem.data} />
      )}
    </section>
  )
}
