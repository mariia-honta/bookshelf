import { coverUrl } from '../api/openLibrary'

type BookCoverProps = {
  coverId: number | null
  title: string
}

export function BookCover({ coverId, title }: BookCoverProps) {
  if (coverId === null) {
    return <div className="cover cover-empty">Немає обкладинки</div>
  }
  return (
    <img
      className="cover"
      src={coverUrl(coverId)}
      alt={`Обкладинка книжки "${title}"`}
      loading="lazy"
    />
  )
}
