type PageTitleProps = {
  title: string
}

export function PageTitle({ title }: PageTitleProps) {
  return <title>{`${title} — Книжкова полиця`}</title>
}
