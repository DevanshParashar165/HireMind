
"use client";

import { useState } from "react";
import Sidebar from "./sidebar";
import Topbar from "./topbar";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Mobile backdrop */}
      {isMobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
        />
      )}

      <Sidebar
        isMobileMenuOpen={isMobileMenuOpen}
        onNavigate={closeMobileMenu}
      />

      <div className="min-h-screen md:pl-[250px]">
        <Topbar onMenuClick={() => setIsMobileMenuOpen(true)} />

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
