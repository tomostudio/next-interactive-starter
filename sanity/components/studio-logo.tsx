/** Ikon Studio yang dipasang lewat `icon` di sanity.config.tsx. */
export default function StudioLogo() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Studio"
    >
      <title>Studio</title>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" />
      <path
        d="M7 8h10M12 8v9"
        stroke="var(--card-bg-color, #fff)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}
