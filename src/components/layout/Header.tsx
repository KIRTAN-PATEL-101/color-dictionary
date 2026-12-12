
import { Search, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 flex h-[var(--header-height)] items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-paper)]/95 px-5 backdrop-blur-sm md:px-10">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-md p-2 text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] md:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <span className="text-sm text-[var(--color-muted)]">
          The archive
        </span>
        <span className="text-sm text-[var(--color-subtle)]">/</span>
        <span className="text-sm font-medium">Dictionary</span>
      </div>

      <button
        type="button"
        className="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-muted)] transition-colors hover:border-[var(--color-border-strong)]"
      >
        <Search size={15} />
        <span className="hidden sm:inline">Search colors...</span>
        <span className="ml-3 hidden rounded border border-[var(--color-border)] px-1.5 py-0.5 text-[10px] sm:inline">
          /
        </span>
      </button>
    </header>
  );
}
