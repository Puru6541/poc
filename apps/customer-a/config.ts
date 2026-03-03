import type { DashboardConfig } from '@platform/config';

/**
 * Customer A — Finance-focused layout
 * Primary:  Indigo (#6366f1)
 * Layout:   Full 3-column row, then wide Revenue + narrow Leads
 */
const config: DashboardConfig = {
  tenantId: 'customer-a',
  customer: 'Customer A',
  theme: {
    primaryColor: '#6366f1',
    accentColor: '#a5b4fc',
  },
  rows: [
    {
      id: 'overview',
      columns: [
        { feature: 'RevenueCard', span: 4 },
        { feature: 'AnalyticsCard', span: 4 },
        { feature: 'LeadsCard', span: 4 },
      ],
    },
    {
      id: 'detail',
      columns: [
        { feature: 'RevenueCard', span: 8 },
        { feature: 'LeadsCard', span: 4 },
      ],
    },
  ],
};

export default config;
