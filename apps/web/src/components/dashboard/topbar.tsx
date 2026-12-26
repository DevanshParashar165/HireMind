
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/90 px-5 backdrop-blur-xl md:px-8">
      <div>
        <p className="text-sm font-semibold text-[var(--foreground)]">
          Job Discovery
        </p>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Find opportunities that match your potential.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Search"
          className="rounded-lg border border-[var(--border)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
        >
          <Search size={18} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg border border-[var(--border)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
        </button>

        <ThemeToggle />
      </div>
    </header>
  );
}
