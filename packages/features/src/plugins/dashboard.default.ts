import type { AppPlugin } from '@platform/plugin-system';
import { featureRegistry } from '../registry';

/**
 * Default dashboard plugin — wraps the platform feature registry as an AppPlugin.
 *
 * All tenants receive this plugin unless they have a registered override in
 * tenant-config. To extend for a specific tenant, import featureRegistry,
 * spread it into layoutSlots, then override individual keys.
 *
 * @example Adding a new tenant override:
 *   // packages/features/src/plugins/dashboard.acme.ts
 *   import { featureRegistry } from '../registry';
 *   import { lazy } from 'react';
 *
 *   const AcmeRevenueCard = lazy(() =>
 *     import('../overrides/RevenueCardAcme').then((m) => ({ default: m.RevenueCardAcme }))
 *   );
 *
 *   const dashboardAcmePlugin: AppPlugin = {
 *     id: 'dashboard',
 *     layoutSlots: { ...featureRegistry, RevenueCard: AcmeRevenueCard },
 *   };
 *   export default dashboardAcmePlugin;
 */
export const dashboardPlugin: AppPlugin = {
  id: 'dashboard',
  layoutSlots: featureRegistry,
  navItems: [
    { label: 'Dashboard', path: '/', order: 0 },
  ],
};

export default dashboardPlugin;
