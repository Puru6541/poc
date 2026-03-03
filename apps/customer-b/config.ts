import type { DashboardConfig } from '@platform/config';

/**
 * Customer B — Growth-focused layout
 * Primary:  Emerald (#059669)
 * Layout:   2-column top, full-width Revenue banner, 3-column bottom
 */
const config: DashboardConfig = {
  tenantId: 'customer-b',
  customer: 'Customer B',
  theme: {
    primaryColor: '#059669',
    accentColor: '#6ee7b7',
  },
  rows: [
    {
      id: 'top',
      columns: [
        { feature: 'AnalyticsCard', span: 6 },
        { feature: 'LeadsCard', span: 6 },
      ],
    },
    {
      id: 'banner',
      columns: [
        { feature: 'RevenueCard', span: 12 },
      ],
    },
    {
      id: 'bottom',
      columns: [
        { feature: 'LeadsCard', span: 4 },
        { feature: 'AnalyticsCard', span: 4 },
        { feature: 'RevenueCard', span: 4 },
      ],
    },
  ],
};

export default config;
