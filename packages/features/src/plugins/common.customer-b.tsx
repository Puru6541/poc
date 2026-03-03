import { lazy } from 'react';
import type { AppPlugin } from '@platform/plugin-system';

/**
 * Customer B override for the common plugin.
 *
 * Renders the same SettingsPage but with the Notifications section hidden —
 * Customer B manages notifications externally via their own tooling.
 * No tenant conditionals live inside SettingsPage itself.
 */
const SettingsPageCustomerB = lazy(async () => {
  const { SettingsPage } = await import('../pages/SettingsPage');
  return {
    default: function SettingsPageWrapper() {
      return <SettingsPage hiddenSections={['Notifications']} />;
    },
  };
});

const commonCustomerBPlugin: AppPlugin = {
  id: 'common',
  navItems: [
    { label: 'Settings', path: '/settings', order: 99 },
  ],
  routes: [
    { path: '/settings', element: SettingsPageCustomerB },
  ],
};

export default commonCustomerBPlugin;
