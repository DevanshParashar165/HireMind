
import Sidebar from "./sidebar";
import Topbar from "./topbar";

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar />

      <div className="min-h-screen md:pl-[250px]">
        <Topbar />

        <main className="mx-auto w-full max-w-[1600px] p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
