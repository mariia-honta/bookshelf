type SearchFormProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchForm({ value, onChange }: SearchFormProps) {
  return (
    <form role="search" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="search">Назва або автор</label>
      <input
        id="search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Наприклад, Кобзар або Шевченко"
      />
    </form>
  )
}
