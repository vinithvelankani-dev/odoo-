import type { ReactNode } from "react";

function IconButton({
  children,
  label,
  badge,
}: {
  children: ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="relative flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:bg-white/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {children}
      {badge ? (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose px-1 text-[10px] font-semibold text-white">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

export default function TopBar() {
  return (
    <header className="flex h-16 items-center justify-between px-6">
      <button
        type="button"
        aria-label="Expand navigation"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:bg-white/5 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 5l7 7-7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="flex items-center gap-1.5">
        <IconButton label="Ask Velo AI">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="g-ai" x1="2" y1="2" x2="22" y2="22">
                <stop stopColor="#8b6ef2" />
                <stop offset="0.5" stopColor="#fb7185" />
                <stop offset="1" stopColor="#fbbf24" />
              </linearGradient>
            </defs>
            <path
              d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"
              fill="url(#g-ai)"
            />
          </svg>
        </IconButton>

        <IconButton label="Messages" badge={3}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </IconButton>

        <IconButton label="Recent activity">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M12 8v4.5l3 2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </IconButton>

        <div className="mx-1 h-5 w-px bg-line-strong" />

        <span className="hidden rounded-md border border-line px-2.5 py-1 text-xs font-semibold tracking-wide text-mist sm:inline-block">
          VELO
        </span>

        <button
          type="button"
          aria-label="Account menu"
          className="relative ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#4f8cff] to-[#8b6ef2] text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          S
          <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-void bg-emerald" />
        </button>
      </div>
    </header>
  );
}
