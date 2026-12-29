
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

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
      {
        name: "Recommended",
        href: "/jobs/recommended",
        icon: BriefcaseBusiness,
      },
      {
        name: "Explore Jobs",
        href: "/jobs/explore",
        icon: Compass,
      },
      {
        name: "Match Analytics",
        href: "/jobs/analytics",
        icon: ChartNoAxesCombined,
      },
      {
        name: "Application Tracker",
        href: "/jobs/tracker",
        icon: ClipboardList,
      },
    ],
  },
];

type SidebarProps = {
  isMobileMenuOpen: boolean;
  onNavigate: () => void;
};

export default function Sidebar({
  isMobileMenuOpen,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      id="dashboard-sidebar"
      className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 ease-in-out md:z-40 md:translate-x-0 ${
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Logo */}
      <Link
        href="/jobs/recommended"
        onClick={onNavigate}
        className="flex h-[76px] shrink-0 items-center gap-3 border-b border-[var(--border)] px-6"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
          <BrainCircuit size={25} />
        </div>

        <span className="text-xl font-bold tracking-tight text-[var(--foreground)]">
          Hire<span className="text-[var(--primary)]">Mind</span>
        </span>
      </Link>

      {/* Navigation */}
      <div className="flex-1 space-y-8 overflow-y-auto px-4 py-7">
        {navigation.map((group) => (
          <div key={group.label}>
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
              {group.label}
            </p>

            <nav className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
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

        {/* AI Intelligence */}
        <div>
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
            AI Intelligence
          </p>

          <Link
            href="/assistant"
            onClick={onNavigate}
            aria-current={pathname === "/assistant" ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
              pathname === "/assistant"
                ? "bg-[var(--primary-soft)] text-[var(--primary)]"
                : "text-[var(--foreground-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            }`}
          >
            <Sparkles size={18} />
            AI Career Assistant
          </Link>
        </div>
      </div>

      {/* Bottom section */}
      <div className="shrink-0 border-t border-[var(--border)] p-4">
        <Link
          href="/settings"
          onClick={onNavigate}
          aria-current={pathname === "/settings" ? "page" : undefined}
          className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
            pathname === "/settings"
              ? "bg-[var(--primary-soft)] text-[var(--primary)]"
              : "text-[var(--foreground-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
          }`}
        >
          <Settings size={18} />
          Settings
        </Link>

        {/* Profile */}
        <div className="mt-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background-secondary)] p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)]">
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
