import type { PluginFactory, TenantPluginMap } from './types';

/**
 * Stores per-tenant plugin override factories.
 *
 * Each factory is a dynamic import — Vite emits it as a separate JS chunk.
 * Only the active tenant's factory is ever invoked at runtime, so unused
 * tenant chunks are never downloaded by the browser.
 *
 * Usage (in your app bootstrap):
 *
 *   tenantConfig.set('acme', {
 *     dashboard: () => import('@platform/features/plugins/dashboard.acme'),
 *   });
 *
 *   tenantConfig.set('zenith', {
 *     dashboard: () => import('@platform/features/plugins/dashboard.zenith'),
 *   });
 *
 * To add a new tenant:
 *   1. Create the plugin file  (e.g. packages/features/src/plugins/dashboard.acme.ts)
 *   2. Export an AppPlugin as the default export
 *   3. Call tenantConfig.set() in plugin-bootstrap.ts with a factory pointing to it
 */
export class TenantConfigStore {
  readonly #tenants = new Map<string, TenantPluginMap>();
  readonly #pluginIds = new Map<string, ReadonlyArray<string>>();

  /**
   * Register override factories for a tenant.
   * Calling set() again for the same tenant merges the maps — later keys win.
   */
  set(tenantId: string, overrides: TenantPluginMap): void {
    const existing = this.#tenants.get(tenantId) ?? {};
    this.#tenants.set(tenantId, { ...existing, ...overrides });
  }

  /** Retrieve the factory for a specific tenant + feature combination. */
  getFactory(tenantId: string, featureId: string): PluginFactory | undefined {
    return this.#tenants.get(tenantId)?.[featureId];
  }

  /** Whether this tenant has any registered overrides. */
  has(tenantId: string): boolean {
    return this.#tenants.has(tenantId);
  }

  /**
   * Declare which plugin IDs are active for a tenant.
   * Used by resolveTenantPlugins() to load all plugins in one call.
   */
  setPlugins(tenantId: string, pluginIds: ReadonlyArray<string>): void {
    this.#pluginIds.set(tenantId, pluginIds);
  }

  /** Returns the plugin IDs registered for a tenant, or an empty array. */
  getPlugins(tenantId: string): ReadonlyArray<string> {
    return this.#pluginIds.get(tenantId) ?? [];
  }
}

/**
 * Singleton tenant config store.
 * Populate it during app bootstrap before calling resolvePlugin().
 */
export const tenantConfig = new TenantConfigStore();
