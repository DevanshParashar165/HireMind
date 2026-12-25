
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/90 px-5 backdrop-blur-xl md:px-8">
      <div>
        <p className="text-sm font-semibold text-white">
          Job Discovery
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Find opportunities that match your potential.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          aria-label="Search"
          className="rounded-lg border border-[var(--border)] p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <Search size={18} />
        </button>

        <button
          aria-label="Notifications"
          className="relative rounded-lg border border-[var(--border)] p-2.5 text-slate-400 transition hover:bg-white/5 hover:text-white"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-indigo-400" />
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
