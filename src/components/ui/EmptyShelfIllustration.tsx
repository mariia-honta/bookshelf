export function EmptyShelfIllustration() {
  return (
    <svg
      className="empty-illustration"
      viewBox="0 0 160 100"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="10" y="78" width="140" height="6" rx="2" fill="currentColor" />
      <rect
        x="20"
        y="84"
        width="6"
        height="12"
        rx="1"
        fill="currentColor"
        opacity="0.6"
      />
      <rect
        x="134"
        y="84"
        width="6"
        height="12"
        rx="1"
        fill="currentColor"
        opacity="0.6"
      />
      <rect
        x="28"
        y="40"
        width="12"
        height="38"
        rx="2"
        fill="var(--color-accent)"
      />
      <rect
        x="42"
        y="48"
        width="10"
        height="30"
        rx="2"
        fill="currentColor"
        opacity="0.5"
      />
      <rect
        x="96"
        y="66"
        width="40"
        height="12"
        rx="2"
        fill="var(--color-accent)"
        opacity="0.7"
      />
      <circle cx="80" cy="30" r="3" fill="var(--color-accent)" opacity="0.5" />
      <circle cx="100" cy="18" r="2" fill="currentColor" opacity="0.3" />
      <circle cx="64" cy="20" r="2" fill="currentColor" opacity="0.3" />
    </svg>
  )
}
