import { createContext, useContext } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import { featureRegistry } from '@platform/features';

/**
 * The resolved set of layout slot components for the current render.
 *
 * Keyed by FeatureKey string values — each entry is a lazy-loaded component.
 * The default value is the platform featureRegistry; DashboardLayout overrides
 * this with a plugin-merged version when a plugin prop is provided.
 */
export type ResolvedSlots = Record<string, LazyExoticComponent<ComponentType>>;

export const FeatureRegistryContext = createContext<ResolvedSlots>(featureRegistry);

/** Consume the nearest resolved slot map. Used exclusively by ColumnCell. */
export function useResolvedSlots(): ResolvedSlots {
  return useContext(FeatureRegistryContext);
}
