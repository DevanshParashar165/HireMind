
import Link from "next/link";
import {
  BrainCircuit,
  BriefcaseBusiness,
  Compass,
  ChartNoAxesCombined,
  ClipboardList,
  Settings,
  UserRound,
  Sparkles,
} from "lucide-react";

const navigation = [
  {
    label: "Job Discovery",
    items: [
      { name: "Recommended", href: "/jobs/recommended", icon: BriefcaseBusiness },
      { name: "Explore Jobs", href: "/jobs/explore", icon: Compass },
      { name: "Match Analytics", href: "/jobs/analytics", icon: ChartNoAxesCombined },
      { name: "Application Tracker", href: "/jobs/tracker", icon: ClipboardList },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[250px] flex-col border-r border-[var(--border)] bg-[var(--surface)] md:flex">
      <Link
        href="/jobs/recommended"
        className="flex h-[76px] items-center gap-3 border-b border-[var(--border)] px-6"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <BrainCircuit size={25} />
        </div>

        <span className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Hire<span className="text-[var(--primary)]">Mind</span>
        </span>
      </Link>

      <div className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
        {navigation.map((group) => (
          <div key={group.label}>
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              {group.label}
            </p>

            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = item.name === "Recommended";

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg border px-3 py-3 text-sm transition ${
                      active
                        ? "border-[var(--primary)]/20 bg-[var(--primary-soft)] text-[var(--primary)]"
                        : "border-transparent text-[var(--foreground-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}

        <div>
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
            AI Intelligence
          </p>

          <Link
            href="/assistant"
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[var(--foreground-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          >
            <Sparkles size={18} />
            AI Career Assistant
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--border)] p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-[var(--foreground-secondary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
        >
          <Settings size={18} />
          Settings
        </Link>

        <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background-secondary)] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">
            <UserRound size={18} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-[var(--foreground)]">
              Your Profile
            </p>
            <p className="text-xs text-[var(--muted)]">
              Candidate account
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
