import { lazy } from 'react';
import type { AppPlugin } from '@platform/plugin-system';
import { featureRegistry } from '../registry';

/**
 * Customer A dashboard plugin override.
 *
 * Inherits all default layout slots and replaces RevenueCard with the
 * Pro variant (additional KPIs, gradient background). Adds a Chat page
 * reachable via sidebar navigation.
 */
const RevenueCardPro = lazy(() =>
  import('../overrides/RevenueCardPro').then((m) => ({ default: m.RevenueCardPro }))
);

const ChatPage = lazy(() =>
  import('../pages/ChatPage').then((m) => ({ default: m.ChatPage }))
);

const dashboardCustomerAPlugin: AppPlugin = {
  id: 'dashboard',
  layoutSlots: {
    ...featureRegistry,
    RevenueCard: RevenueCardPro,
  },
  navItems: [
    { label: 'Home', path: '/', order: 0 },
    { label: 'Chat', path: '/chat', order: 1 },
  ],
  routes: [
    { path: '/chat', element: ChatPage },
  ],
  themeOverrides: {
    primaryColor: '#6366f1',
    accentColor: '#a5b4fc',
  },
};

export default dashboardCustomerAPlugin;
