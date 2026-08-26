export default function WorkspaceBanner() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-surface/60 py-5 pr-6 pl-6">
      <span className="absolute top-0 left-0 h-full w-1 bg-accent" />
      <p className="text-[15px] leading-relaxed text-ink/90">
        Welcome back. Everything your team runs on lives here — pick an app
        to get moving.
      </p>
    </div>
  );
}
