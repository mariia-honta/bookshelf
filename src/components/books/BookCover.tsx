import { coverUrl } from '../../api/openLibrary'

type BookCoverProps = {
  coverId: number | null
  title: string
  size?: 'S' | 'M' | 'L'
}

export function BookCover({ coverId, title, size }: BookCoverProps) {
  if (coverId === null) {
    return <div className="cover cover-empty">Немає обкладинки</div>
  }
  return (
    <img
      className="cover"
      src={coverUrl(coverId, size)}
      alt={`Обкладинка книжки "${title}"`}
      loading="lazy"
    />
  )
}
