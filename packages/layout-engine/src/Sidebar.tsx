import { Suspense } from 'react';
import { NavLink } from 'react-router-dom';
import type { ComponentType, LazyExoticComponent } from 'react';
import type { NavItem } from '@platform/plugin-system';

export interface SidebarProps {
  readonly navItems: ReadonlyArray<NavItem>;
  readonly topSlot?: LazyExoticComponent<ComponentType>;
  readonly bottomSlot?: LazyExoticComponent<ComponentType>;
}

const slotFallback = (
  <div className="h-8 w-full animate-pulse rounded-xl bg-gray-100" />
);

const BASE =
  'flex items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium transition-all duration-150';
const INACTIVE = `${BASE} text-gray-700 hover:bg-gray-100 hover:text-gray-900`;
const ACTIVE = `${BASE} text-white`;

/**
 * Generic sidebar shell. Has zero knowledge of tenants or specific features.
 *
 * Uses react-router NavLink — active state is detected automatically by
 * matching the current URL, so no activePath prop is needed.
 * The active background colour comes from var(--color-primary), which is set
 * by the host app from the tenant's theme — no hardcoded colours here.
 */
export function Sidebar({
  navItems,
  topSlot: TopSlot,
  bottomSlot: BottomSlot,
}: SidebarProps) {
  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-gray-100 bg-white">
      {/* Top Slot */}
      {TopSlot && (
        <div className="border-b border-gray-100 px-5 py-4">
          <Suspense fallback={slotFallback}>
            <TopSlot />
          </Suspense>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Main navigation">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end
                className={({ isActive }) => (isActive ? ACTIVE : INACTIVE)}
                style={({ isActive }) =>
                  isActive ? { backgroundColor: 'var(--color-primary)' } : undefined
                }
              >
                {item.icon !== undefined && (
                  <span className="shrink-0">{item.icon}</span>
                )}
                <span className="truncate">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom Slot */}
      {BottomSlot && (
        <div className="border-t border-gray-100 px-5 py-4">
          <Suspense fallback={slotFallback}>
            <BottomSlot />
          </Suspense>
        </div>
      )}
    </aside>
  );
}
