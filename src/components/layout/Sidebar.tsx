
import {
  BookOpen,
  Palette,
  Heart,
  Layers,
  Settings,
  Clock3,
  Bookmark,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Dictionary", path: "/dictionary", icon: BookOpen },
  { label: "Colors", path: "/colors", icon: Palette },
  { label: "Color Studio", path: "/studio", icon: Palette },
  { label: "Favorites", path: "/favorites", icon: Heart },
  { label: "Recently Viewed", path: "/recently-viewed", icon: Clock3},
  { label: "Collections", path: "/collections", icon: Layers },
  {
  label: "Saved Colors",
  path: "/saved-colors",
  icon: Bookmark,
},
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex fixed inset-y-0 left-0 z-30 w-[248px] flex-col border-r border-[var(--color-border)] bg-[var(--color-paper)]">
      <NavLink
        to="/dictionary"
        className="flex h-[76px] items-center gap-3 border-b border-[var(--color-border)] px-6"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#292820] text-sm font-bold text-white">
          C
        </div>

        <div>
          <p className="font-editorial text-lg leading-tight">
            Chromatic
          </p>
          <p className="text-[10px] tracking-[0.18em] text-[var(--color-muted)] uppercase">
            Color dictionary
          </p>
        </div>
      </NavLink>

      <div className="px-4 pt-8">
        <p className="eyebrow px-3 pb-3">Workspace</p>

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-[var(--color-paper-dark)] font-medium text-[var(--color-ink)]"
                      : "text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-ink)]"
                  }`
                }
              >
                <Icon size={17} strokeWidth={1.7} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-[var(--color-border)] p-4">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? "bg-[var(--color-paper-dark)] text-[var(--color-ink)]"
                : "text-[var(--color-muted)] hover:bg-[var(--color-paper-dark)] hover:text-[var(--color-ink)]"
            }`
          }
        >
          <Settings size={17} strokeWidth={1.7} />
          Settings
        </NavLink>

        <p className="px-3 pt-4 text-[10px] text-[var(--color-subtle)]">
          Inspired by Sanzo Wada
        </p>
      </div>
    </aside>
  );
}
