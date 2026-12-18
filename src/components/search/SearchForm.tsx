type SearchFormProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchForm({ value, onChange }: SearchFormProps) {
  return (
    <form
      role="search"
      className="search-form"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor="search">Назва або автор</label>
      <div className="search-input-wrap">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          id="search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Наприклад, Кобзар або Шевченко"
        />
      </div>
    </form>
  )
}
