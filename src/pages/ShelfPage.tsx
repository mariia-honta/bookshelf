import { useState } from 'react'
import { useShelf } from '../queries/shelf'
import { statusLabel } from '../utils/shelf'
import type { ShelfStatus } from '../types'
import { StatusSwitcher } from '../components/shelf/StatusSwitcher'
import { ShelfList } from '../components/shelf/ShelfList'
import { GoalProgress } from '../components/goal/GoalProgress'
import { GoalForm } from '../components/goal/GoalForm'
import { ShelfEmpty } from '../components/shelf/ShelfEmpty'
import { ErrorMessage, Loading } from '../components/ui/QueryStatus'
import { PageTitle } from '../components/ui/PageTitle'

export function ShelfPage() {
  const [status, setStatus] = useState<ShelfStatus>('want')
  const shelf = useShelf()

  const intro = (
    <header className="page-intro">
      <PageTitle title="Моя полиця" />
      <h1>Моя полиця</h1>
      <p>Ваші книжки, розкладені за статусами, і ціль на рік.</p>
    </header>
  )

  if (shelf.isPending) {
    return (
      <section>
        {intro}
        <Loading text="Завантажуємо полицю…" />
      </section>
    )
  }
  if (shelf.isError) {
    return (
      <section>
        {intro}
        <ErrorMessage
          text="Не вдалося завантажити полицю."
          onRetry={() => shelf.refetch()}
        />
      </section>
    )
  }

  const counts: Record<ShelfStatus, number> = {
    want: shelf.data.filter((item) => item.status === 'want').length,
    reading: shelf.data.filter((item) => item.status === 'reading').length,
    read: shelf.data.filter((item) => item.status === 'read').length,
  }
  const items = shelf.data.filter((item) => item.status === status)

  return (
    <section>
      {intro}
      <section className="card goal-card" aria-label="Ціль на рік">
        <GoalProgress />
        <GoalForm />
      </section>
      <StatusSwitcher value={status} counts={counts} onChange={setStatus} />
      {items.length === 0 ? (
        <ShelfEmpty
          text={`У розділі «${statusLabel(status)}» поки порожньо.`}
        />
      ) : (
        <ShelfList items={items} />
      )}
    </section>
  )
}
