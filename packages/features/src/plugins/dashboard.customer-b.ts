import { lazy } from 'react';
import type { AppPlugin } from '@platform/plugin-system';
import { featureRegistry } from '../registry';

const ReportsPage = lazy(() =>
  import('../pages/ReportsPage').then((m) => ({ default: m.ReportsPage }))
);

const dashboardCustomerBPlugin: AppPlugin = {
  id: 'dashboard',
  layoutSlots: featureRegistry,
  navItems: [
    { label: 'Dashboard', path: '/', order: 0 },
    { label: 'Reports', path: '/reports', order: 1 },
  ],
  routes: [
    { path: '/reports', element: ReportsPage },
  ],
};

export default dashboardCustomerBPlugin;
