# Книжкова полиця

Застосунок для відстеження прочитаного: шукаєте книжку в каталозі Open Library, додаєте її на свою полицю («Хочу прочитати», «Читаю», «Прочитано»), ставите оцінку, пишете відгук і стежите за ціллю на рік.

**Демо:** https://bookshelf-five-blush.vercel.app

**Рівень:** A (100)

Тестовий вхід: `mariia` / `books2026` або `reader` / `books2026`.

## Можливості

- **Пошук книжок** за назвою або автором (Open Library) із затримкою введення (debounce), запитом в адресі (`?q=…`) і кнопкою «Показати ще».
- **Рекомендовані добірки** за темами, поки в полі пошуку менше 2 символів.
- **Сторінка книжки** `/books/:key`: обкладинка, автори, опис, теми, статус на полиці, відгуки.
- **Відгуки:** список і форма з валідацією (React Hook Form + Zod), оцінка зірочками.
- **Моя полиця:** книжки за статусами, зміна статусу, оцінка прочитаних, видалення.
- **Ціль на рік:** кількість книжок, прогрес «7 з 20» рахується з книжок, прочитаних цього року.
- **Вхід:** у кожного користувача своя полиця й своя ціль. Сторінка полиці закрита для гостя.
- **Стани запитів:** завантаження (у сітках книжок — сірі заготовки skeleton, в інших місцях — текст), помилка з кнопкою «Повторити», порожній результат.
- **Доступність:** семантичні теги, підписи полів, `aria-*`, видимий фокус, контраст за WCAG.

## Потік даних

`App` підключає `QueryClientProvider` (кеш TanStack Query) і всередині нього `RouterProvider` (маршрути з middleware). `Layout` показує шапку й через `Outlet` потрібну сторінку. Сторінки компонують інтерфейс, отримують потрібні дані через хуки й передають їх дочірнім компонентам пропсами.

Позначення:

- суцільна стрілка — дані йдуть униз: пропси (підписані назвою пропса) і читання з кешу чи сховища;
- пунктирна стрілка — подія йде вгору: колбек (`onChange`), мутація з інвалідацією кешу;
- рамка-група — сторінка (маршрут);
- циліндр — де живуть дані: кеш TanStack Query, `api/` (Open Library, MockAPI), ціль у Jotai (`localStorage`), користувач (`sessionStorage`), пошуковий запит в адресі (`?q=`).

`GoalProgress` бере дані з двох місць через `useReadingProgress`: ціль — з Jotai, кількість прочитаних цього року — з кешу полиці TanStack Query (`select: countReadInYear`).

На схемі не показані компоненти станів: `Loading`, `BookGridSkeleton`, `EmptyMessage`, `ErrorMessage` (його `onRetry` викликає `refetch` батьківського запиту), `SaveStatus`; допоміжний компонент форми `FormField`; декоративні SVG. Вони лише показують те, що отримують пропсами, і не змінюють потік даних.

```mermaid
flowchart TD
  App["App"] -->|"client = queryClient"| QCP["QueryClientProvider"]
  QCP -->|"children"| RP["RouterProvider router + middleware"]
  RP --> Layout["Layout"]
  Layout --> UserMenu

  subgraph S["Пошук /"]
    SearchPage -->|"value, onChange"| SearchForm
    SearchForm -.->|"onChange → setQuery"| SearchPage
    SearchPage -->|"query"| SearchResults
    SearchResults --> RecommendedBooks
    RecommendedBooks -->|"query"| RecommendedGrid
    SearchResults -->|"books"| BookGrid
    RecommendedGrid -->|"books"| BookGrid
    BookGrid -->|"book"| BookCard
    BookCard -->|"coverId, title"| BookCover
    SearchResults -->|"shown, total, hasMore"| LoadMore
    LoadMore -.->|"onLoadMore → fetchNextPage"| SearchResults
  end

  subgraph B["Книжка /books/:key"]
    BookPage -->|"book"| BookInfo
    BookPage -->|"book (увійшов)"| ShelfControls
    BookPage -->|"гість"| SignInToAdd
    BookPage -->|"workKey"| BookReviews
    ShelfControls -->|"book"| AddToShelfButtons
    ShelfControls -->|"item"| ShelfItemControls
    BookReviews -->|"reviews"| ReviewList
    BookReviews -->|"workKey"| ReviewForm
    BookInfo -->|"coverId, title"| BookCover2["BookCover"]
    ReviewList -->|"rating"| Stars
    ReviewForm -->|"value"| StarRating
    StarRating -.->|"onChange → поле форми"| ReviewForm
    ShelfItemControls -->|"value = rating"| StarRating2["StarRating"]
    StarRating2 -.->|"onChange → mutate"| ShelfItemControls
  end

  subgraph P["Полиця /shelf"]
    ShelfPage -->|"value, counts, onChange"| StatusSwitcher
    StatusSwitcher -.->|"onChange → setStatus"| ShelfPage
    ShelfPage -->|"items"| ShelfList
    ShelfList -->|"item"| ShelfItemControls2["ShelfItemControls"]
    ShelfPage --> GoalProgress
    ShelfPage --> GoalForm
    ShelfPage -->|"text (порожньо)"| ShelfEmpty
    ShelfList -->|"coverId, title"| BookCover3["BookCover"]
  end

  subgraph L["Вхід /login"]
    LoginPage --> LoginForm
  end

  Layout -->|"Outlet"| S & B & P & L
  Layout -->|"Outlet: *"| NotFoundPage[["NotFoundPage 404"]]

  Cache[("Кеш TanStack Query")]
  API[("api/: Open Library, MockAPI")]
  Jotai[("Jotai → localStorage")]
  Session[("sessionStorage")]
  URL[("Адреса ?q=")]

  QCP -.-|"надає кеш"| Cache
  S -->|"useInfiniteQuery / useQuery"| Cache
  B & P -->|"useQuery"| Cache
  B & P -.->|"мутації → invalidate"| Cache
  Cache <-->|"fetch"| API
  Cache -->|"прочитано: select countReadInYear"| GoalProgress
  Jotai -->|"goal"| GoalProgress
  Jotai -->|"goal"| GoalForm
  GoalForm -.->|"setGoal"| Jotai
  URL <-->|"useSearchQuery"| S
  L & UserMenu -->|"signIn / useUser"| Session
```

## Технології

| Що               | Чим                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Збирання         | Vite                                                                                                                      |
| Інтерфейс        | React 19, TypeScript (`strict: true`, без `any`)                                                                          |
| Маршрути         | React Router (data mode, middleware)                                                                                      |
| Серверні дані    | TanStack Query (`useQuery`, `useInfiniteQuery`, мутації, інвалідація)                                                     |
| Клієнтський стан | Jotai (`atomWithStorage`)                                                                                                 |
| Форми            | React Hook Form + Zod                                                                                                     |
| Тести            | Vitest, React Testing Library, MSW                                                                                        |
| Стилі            | CSS з дизайн-токенами (CSS-змінні)                                                                                        |
| Якість коду      | ESLint, Prettier                                                                                                          |
| API              | [Open Library](https://openlibrary.org/developers/api) (каталог книжок), [MockAPI](https://mockapi.io) (полиця й відгуки) |
| Розгортання      | Vercel (`vercel.json` з rewrite для клієнтських маршрутів)                                                                |

## Запуск локально

Потрібен Node.js 22.22 або новіший (цього вимагає React Router 8).

```bash
git clone https://github.com/mariia-honta/bookshelf.git
cd bookshelf
npm install
npm run dev
```

Відкрийте адресу, яку покаже Vite (зазвичай http://localhost:5173).

Адреса MockAPI лежить у файлі `.env` у змінній `VITE_MOCKAPI_URL`. Вона не секретна, тож файл є в репозиторії, і нічого налаштовувати не треба.

## Використання ШІ

Під час роботи використовувався ШІ Claude від Anthropic. Він допомагав з поясненнями, написанням і редагуванням коду, а також був консультантом щодо дизайну й перевірки коду. Усе, що він пропонував, було запущено і перевірено мною вручну.
