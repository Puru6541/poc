/**
 * Central type definitions for the multi-tenant dashboard platform.
 * All packages and customer configs derive from these types.
 * Add new FeatureKey values here to register new features globally.
 */

/** Union of all available dashboard feature identifiers */
export type FeatureKey = 'RevenueCard' | 'AnalyticsCard' | 'LeadsCard';

/** Valid column span values in a 12-column grid */
export type ColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/** A single cell within a row: which feature and how wide */
export interface ColumnConfig {
  feature: FeatureKey;
  span: ColSpan;
}

/** A horizontal row of columns */
export interface RowConfig {
  id: string;
  columns: ColumnConfig[];
}

/** Customer branding tokens injected as CSS custom properties */
export interface ThemeConfig {
  primaryColor: string;
  accentColor?: string;
}

/** Complete build-time config for a single customer tenant */
export interface DashboardConfig {
  /** Matches the CUSTOMER env var — passed to resolvePlugin() for runtime plugin resolution */
  tenantId: string;
  customer: string;
  theme: ThemeConfig;
  rows: RowConfig[];
}
