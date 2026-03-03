import { lazy } from 'react';
import type { ComponentType, LazyExoticComponent } from 'react';
import type { FeatureKey } from '@platform/config';

/**
 * Plugin-style feature registry with dynamic code-splitting.
 * Each feature is loaded as a separate chunk on demand via React.lazy().
 *
 * To add a new feature:
 *   1. Create the component in packages/features/src/
 *   2. Add the key to FeatureKey in packages/config/src/types.ts
 *   3. Register it here with a dynamic import
 *
 * The layout engine wraps each entry in <Suspense> at render time.
 * No if/else, no switch — pure data-driven dispatch.
 */
export const featureRegistry: Record<FeatureKey, LazyExoticComponent<ComponentType>> = {
  RevenueCard: lazy(() =>
    import('./RevenueCard').then((m) => ({ default: m.RevenueCard }))
  ),
  AnalyticsCard: lazy(() =>
    import('./AnalyticsCard').then((m) => ({ default: m.AnalyticsCard }))
  ),
  LeadsCard: lazy(() =>
    import('./LeadsCard').then((m) => ({ default: m.LeadsCard }))
  ),
};
