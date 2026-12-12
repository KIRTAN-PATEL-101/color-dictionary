
import { useEffect } from "react";
import { Search, Menu } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      const isTyping =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      if (
        event.key === "/" &&
        !isTyping &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey
      ) {
        event.preventDefault();
        navigate("/search");
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  const getPageName = () => {
    const path = location.pathname;

    if (path.startsWith("/dictionary/")) return "Combination Details";
    if (path === "/dictionary") return "Dictionary";
    if (path.startsWith("/colors/")) return "Color Details";
    if (path === "/colors") return "Colors";
    if (path === "/search") return "Search";
    if (path === "/favorites") return "Favorites";
    if (path.startsWith("/collections")) return "Collections";
    if (path.startsWith("/studio")) return "Color Studio";
    if (path === "/settings") return "Settings";

    return "Dictionary";
  };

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
        <span className="text-sm font-medium">{getPageName()}</span>
      </div>

      <button
        type="button"
        onClick={() => navigate("/search")}
        className="flex items-center gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-muted)] transition-colors hover:border-[var(--color-border-strong)]"
        aria-label="Search colors and combinations"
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
