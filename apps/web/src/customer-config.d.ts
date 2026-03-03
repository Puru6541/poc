/**
 * Ambient module declaration for the build-time customer config alias.
 * Resolved by Vite alias: @customer-config → apps/${CUSTOMER}/config.ts
 * TypeScript uses this declaration for type checking across all customer builds.
 */
declare module '@customer-config' {
  import type { DashboardConfig } from '@platform/config';
  const config: DashboardConfig;
  export default config;
}
