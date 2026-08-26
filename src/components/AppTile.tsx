import Link from "next/link";
import type { App } from "@/lib/apps";

export default function AppTile({ name, href, icon: Icon }: App) {
  return (
    <Link
      href={href}
      className="group flex flex-col items-center gap-3 text-center outline-none"
    >
      <span className="flex h-24 w-24 items-center justify-center rounded-[22px] border border-line bg-surface shadow-[0_1px_0_0_rgba(255,255,255,0.03)_inset] transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-line-strong group-hover:bg-surface-hover group-hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)] group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-accent">
        <Icon />
      </span>
      <span className="text-[13px] font-medium text-ink/90 transition-colors group-hover:text-ink">
        {name}
      </span>
    </Link>
  );
}
