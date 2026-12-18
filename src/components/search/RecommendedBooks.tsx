import { useState } from 'react'
import { RecommendedGrid } from './RecommendedGrid'

type Topic = {
  label: string
  query: string
}

const TOPICS: Topic[] = [
  { label: 'Класика', query: 'subject:classics' },
  { label: 'Фентезі', query: 'subject:fantasy' },
  { label: 'Детективи', query: 'subject:mystery' },
  { label: 'Наукова фантастика', query: 'subject:"science fiction"' },
]

export function RecommendedBooks() {
  const [topic, setTopic] = useState(TOPICS[0])

  return (
    <section className="recommended" aria-labelledby="recommended-title">
      <h2 id="recommended-title">Рекомендуємо почитати</h2>
      <div className="chips" role="group" aria-label="Тема добірки">
        {TOPICS.map((item) => (
          <button
            key={item.query}
            type="button"
            className="chip"
            aria-pressed={item === topic}
            onClick={() => setTopic(item)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <RecommendedGrid query={topic.query} />
    </section>
  )
}
