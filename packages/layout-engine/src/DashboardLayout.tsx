import { Suspense, useMemo } from 'react';
import type { DashboardConfig, RowConfig, ColumnConfig } from '@platform/config';
import type { AppPlugin } from '@platform/plugin-system';
import { featureRegistry } from '@platform/features';
import { FeatureRegistryContext, useResolvedSlots } from './FeatureRegistryContext';
import type { ResolvedSlots } from './FeatureRegistryContext';
import { colSpanMap } from './spanMap';

// ─── Column Cell ─────────────────────────────────────────────────────────────

interface ColumnCellProps {
  column: ColumnConfig;
}

function ColumnCell({ column }: ColumnCellProps) {
  // Reads the merged registry from context — set by DashboardLayout below.
  // Falls back to the platform featureRegistry default if no Provider is present.
  const slots = useResolvedSlots();
  const Component = slots[column.feature];
  const spanClass = colSpanMap[column.span];

  if (!Component) return null;

  return (
    <div className={spanClass}>
      <Suspense
        fallback={
          <div className="h-full min-h-[140px] w-full animate-pulse rounded-xl border border-gray-200 bg-gray-100" />
        }
      >
        <Component />
      </Suspense>
    </div>
  );
}

// ─── Row ─────────────────────────────────────────────────────────────────────

interface DashboardRowProps {
  row: RowConfig;
}

function DashboardRow({ row }: DashboardRowProps) {
  return (
    <div className="grid grid-cols-12 gap-4">
      {row.columns.map((column, index) => (
        <ColumnCell
          key={`${column.feature}-${index}`}
          column={column}
        />
      ))}
    </div>
  );
}

// ─── Layout ──────────────────────────────────────────────────────────────────

interface DashboardLayoutProps {
  config: DashboardConfig;
  /**
   * Optional resolved plugin from the plugin system.
   * When provided, plugin.layoutSlots are merged over the base featureRegistry —
   * plugin slots take precedence, allowing per-tenant component overrides.
   */
  plugin?: AppPlugin;
}

/**
 * Pure config-driven layout engine with plugin override support.
 *
 * Rendering pipeline:
 *   DashboardConfig → rows[] → columns[] → FeatureRegistryContext → lazy chunk
 *
 * When a plugin is provided, its layoutSlots are spread over the base
 * featureRegistry. The merged result is provided via context so ColumnCell
 * always renders the correct variant — default or overridden — without
 * any if/else branching in this file.
 */
export function DashboardLayout({ config, plugin }: DashboardLayoutProps) {
  // Merge base registry with plugin overrides.
  // plugin is resolved once before React mounts (top-level await in main.tsx),
  // so [plugin] as a dep never triggers after the initial render.
  const mergedSlots = useMemo((): ResolvedSlots => {
    if (plugin?.layoutSlots === undefined) return featureRegistry;
    return { ...featureRegistry, ...plugin.layoutSlots };
  }, [plugin]);

  return (
    <FeatureRegistryContext.Provider value={mergedSlots}>
      <div className="flex flex-col gap-6">
        {config.rows.map((row) => (
          <DashboardRow key={row.id} row={row} />
        ))}
      </div>
    </FeatureRegistryContext.Provider>
  );
}
