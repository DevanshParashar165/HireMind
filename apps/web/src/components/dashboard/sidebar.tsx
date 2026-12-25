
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
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-[var(--primary)]">
          <BrainCircuit size={25} />
        </div>

        <span className="text-xl font-bold tracking-tight">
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
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                      active
                        ? "border border-indigo-400/20 bg-indigo-500/15 text-indigo-300"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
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
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <Sparkles size={18} />
            AI Career Assistant
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--border)] p-4">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <Settings size={18} />
          Settings
        </Link>

        <div className="mt-3 flex items-center gap-3 rounded-lg bg-white/[0.03] p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300">
            <UserRound size={18} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              Your Profile
            </p>
            <p className="text-xs text-slate-500">Candidate account</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
