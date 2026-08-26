import AppGrid from "@/components/AppGrid";
import TopBar from "@/components/TopBar";
import WorkspaceBanner from "@/components/WorkspaceBanner";
import Wordmark from "@/components/Wordmark";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(720px 480px at 8% 78%, rgba(79,140,255,0.16), transparent 60%), radial-gradient(560px 420px at 0% 10%, rgba(139,110,242,0.12), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-1 flex-col">
        <TopBar />

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24">
          <div className="mb-12">
            <WorkspaceBanner />
          </div>

          <AppGrid />
        </main>
      </div>

      <Wordmark />
    </div>
  );
}
