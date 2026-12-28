
import { Bell, Search, Menu } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

type TopbarProps = {
  onMenuClick: () => void;
};

export default function Topbar({ onMenuClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 backdrop-blur-xl sm:px-5 md:px-8">

      {/* Left section */}
      <div className="flex min-w-0 items-center gap-3">

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="shrink-0 rounded-lg border border-[var(--border)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] md:hidden"
        >
          <Menu size={19} />
        </button>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--foreground)]">
            Job Discovery
          </p>

          <p className="mt-1 hidden text-xs text-[var(--muted)] sm:block">
            Find opportunities that match your potential.
          </p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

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
          className="relative hidden rounded-lg border border-[var(--border)] p-2.5 text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)] sm:block"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
        </button>

        <ThemeToggle />
      </div>
    </header>
  );
}
