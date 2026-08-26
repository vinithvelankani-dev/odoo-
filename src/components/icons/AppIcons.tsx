import type { ReactNode } from "react";

function IconShell({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="42"
      height="42"
      fill="none"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function IconInbox() {
  return (
    <IconShell>
      <defs>
        <linearGradient id="g-inbox" x1="6" y1="12" x2="42" y2="38">
          <stop stopColor="#ff8a4c" />
          <stop offset="1" stopColor="#fb7185" />
        </linearGradient>
      </defs>
      <rect x="6" y="12" width="36" height="26" rx="7" fill="url(#g-inbox)" />
      <path
        d="M8 15l16 12 16-12"
        stroke="#0a0d14"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.35"
      />
    </IconShell>
  );
}

export function IconTasks() {
  return (
    <IconShell>
      <rect
        x="9"
        y="9"
        width="30"
        height="30"
        rx="9"
        stroke="#1a5c52"
        strokeWidth="3"
      />
      <path
        d="M16 24l6 6 12-14"
        stroke="#2dd4bf"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconShell>
  );
}

export function IconCalendar() {
  return (
    <span
      className="bg-gradient-to-br from-[#fbbf24] via-[#fb7185] to-[#8b6ef2] bg-clip-text text-[32px] leading-none font-extrabold tracking-tight text-transparent"
      aria-hidden="true"
    >
      26
    </span>
  );
}

export function IconContacts() {
  return (
    <IconShell>
      <rect x="7" y="10" width="34" height="28" rx="8" fill="#123d38" />
      <circle cx="19" cy="21" r="6" fill="#2dd4bf" />
      <path
        d="M10 33c1.4-6 6-9 9-9s7.6 3 9 9"
        fill="#2dd4bf"
        opacity="0.85"
      />
      <rect x="30" y="17" width="8" height="3" rx="1.5" fill="#ff8a4c" />
      <rect
        x="30"
        y="23"
        width="8"
        height="3"
        rx="1.5"
        fill="#ff8a4c"
        opacity="0.7"
      />
    </IconShell>
  );
}

export function IconPipeline() {
  return (
    <IconShell>
      <path
        d="M6 32c8 0 8-16 16-16s8 16 16 16"
        stroke="#8b6ef2"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M6 16c8 0 8 16 16 16s8-16 16-16"
        stroke="#2dd4bf"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.9"
      />
    </IconShell>
  );
}

export function IconInvoicing() {
  return (
    <IconShell>
      <rect x="8" y="26" width="8" height="14" rx="2.5" fill="#e0559f" />
      <rect x="20" y="18" width="8" height="22" rx="2.5" fill="#8b6ef2" />
      <rect x="32" y="10" width="8" height="30" rx="2.5" fill="#fbbf24" />
    </IconShell>
  );
}

export function IconInsights() {
  return (
    <IconShell>
      <rect x="7" y="7" width="15" height="15" rx="5" fill="#8b6ef2" />
      <rect x="26" y="7" width="15" height="9" rx="5" fill="#2dd4bf" />
      <rect x="26" y="20" width="15" height="21" rx="5" fill="#38bdf8" />
      <rect x="7" y="26" width="15" height="15" rx="5" fill="#fb7185" />
    </IconShell>
  );
}

export function IconAutomations() {
  return (
    <IconShell>
      <path
        d="M12 20a12 12 0 0 1 20-8"
        stroke="#ff8a4c"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M36 28a12 12 0 0 1-20 8"
        stroke="#8b6ef2"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M28 8l4 4-4 4"
        stroke="#ff8a4c"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 40l-4-4 4-4"
        stroke="#8b6ef2"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconShell>
  );
}

export function IconCampaigns() {
  return (
    <IconShell>
      <path
        d="M6 38c10-4 14-14 10-26 12 4 18 16 12 26-4 6-14 6-22 0z"
        fill="#e0559f"
      />
      <path
        d="M42 12c-8 2-14 10-12 20-10-2-16-12-12-20 4-6 16-6 24 0z"
        fill="#2dd4bf"
        opacity="0.9"
      />
    </IconShell>
  );
}

export function IconBroadcast() {
  return (
    <IconShell>
      <path d="M8 24L40 8 26 40l-4-12-14-4z" fill="#38bdf8" />
      <path d="M22 28l4 12 6-16-10 4z" fill="#6366f1" opacity="0.85" />
    </IconShell>
  );
}

export function IconEvents() {
  return (
    <IconShell>
      <line
        x1="14"
        y1="8"
        x2="14"
        y2="40"
        stroke="#5b6478"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="34"
        y1="8"
        x2="34"
        y2="40"
        stroke="#5b6478"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M14 10l16 6-16 6z" fill="#ff8a4c" />
      <path d="M34 10l-16 6 16 6z" fill="#e0559f" />
    </IconShell>
  );
}

export function IconForms() {
  return (
    <IconShell>
      <circle cx="14" cy="14" r="6" fill="#38bdf8" />
      <rect x="24" y="10" width="18" height="8" rx="4" fill="#38bdf8" opacity="0.6" />
      <rect x="6" y="28" width="8" height="8" rx="2.5" fill="#fb7185" />
      <rect x="18" y="28" width="24" height="8" rx="4" fill="#fb7185" opacity="0.6" />
    </IconShell>
  );
}

export function IconTeam() {
  return (
    <IconShell>
      <circle cx="18" cy="20" r="9" fill="#8b6ef2" />
      <circle cx="30" cy="20" r="9" fill="#ff8a4c" opacity="0.9" />
      <circle cx="24" cy="30" r="9" fill="#2dd4bf" opacity="0.9" />
    </IconShell>
  );
}

export function IconWorkflows() {
  return (
    <IconShell>
      <rect x="6" y="10" width="36" height="7" rx="3.5" fill="#38bdf8" />
      <rect x="12" y="21" width="24" height="7" rx="3.5" fill="#6366f1" />
      <rect x="18" y="32" width="12" height="7" rx="3.5" fill="#8b6ef2" />
    </IconShell>
  );
}

export function IconApprovals() {
  return (
    <IconShell>
      <path
        d="M24 6l14 5v11c0 10-6 16-14 20-8-4-14-10-14-20V11z"
        fill="#2dd4bf"
      />
      <path
        d="M17 24l5 5 10-11"
        stroke="#0a3f38"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconShell>
  );
}

export function IconMarketplace() {
  return (
    <IconShell>
      <path d="M24 24V6a18 18 0 0 1 18 18z" fill="#8b6ef2" />
      <path d="M24 24H6A18 18 0 0 1 24 6z" fill="#2dd4bf" />
      <path d="M24 24v18A18 18 0 0 1 6 24z" fill="#38bdf8" />
      <path d="M24 24h18A18 18 0 0 1 24 42z" fill="#fb7185" />
    </IconShell>
  );
}
