
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      <Sidebar />

      <div className="min-h-screen md:ml-[248px]">
        <Header />

        <main className="mx-auto w-full max-w-[1600px] px-5 py-8 md:px-10 md:py-12">
          {children}
        </main>
      </div>
    </div>
  );
}
