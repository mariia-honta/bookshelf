import { useParams } from 'react-router'

export function BookPage() {
  const { key } = useParams()

  return (
    <section>
      <h1>Книжка</h1>
      <p>Ідентифікатор книжки: {key}</p>
    </section>
  )
}
