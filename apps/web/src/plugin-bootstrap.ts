import { registry, tenantConfig } from '@platform/plugin-system';
import { dashboardPlugin } from '@platform/features/plugins/dashboard.default';
import { commonPlugin } from '@platform/features/plugins/common';

// ── Register platform defaults ────────────────────────────────────────────────
//
// Every plugin listed here is available to all tenants as a fallback.
// Call registry.register() for each feature your platform ships.

registry.register(dashboardPlugin);
registry.register(commonPlugin);

// ── Register tenant overrides ─────────────────────────────────────────────────
//
// Each factory is a separate Vite chunk. At runtime only the active tenant's
// factory is called — unused tenant chunks are never downloaded.
//
// To add a new tenant:
//   1. Create packages/features/src/plugins/dashboard.<tenant>.ts
//   2. Export an AppPlugin as the default export
//   3. Add a tenantConfig.set() call below

tenantConfig.set('customer-a', {
  dashboard: () => import('@platform/features/plugins/dashboard.customer-a'),
});
tenantConfig.setPlugins('customer-a', ['dashboard', 'common']);

tenantConfig.set('customer-b', {
  dashboard: () => import('@platform/features/plugins/dashboard.customer-b'),
  common:    () => import('@platform/features/plugins/common.customer-b'),
});
tenantConfig.setPlugins('customer-b', ['dashboard', 'common']);

// ── Feature flags ─────────────────────────────────────────────────────────────
//
// All plugins are enabled by default (opt-in disabling).
// Uncomment and configure as needed:
//
//   featureFlags.set('analytics', false);
//   featureFlags.setAll({ crm: false, reports: true });
