import { lazy } from 'react';
import type { AppPlugin } from '@platform/plugin-system';

const SettingsPage = lazy(() =>
  import('../pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

/**
 * Common platform plugin — active for every tenant.
 *
 * Add routes and nav items here that should appear regardless of which
 * tenant-specific plugin is loaded. No overrides exist for this plugin;
 * all tenants share the same version.
 */
export const commonPlugin: AppPlugin = {
  id: 'common',
  navItems: [
    { label: 'Settings', path: '/settings', order: 99 },
  ],
  routes: [
    { path: '/settings', element: SettingsPage },
  ],
};

export default commonPlugin;
