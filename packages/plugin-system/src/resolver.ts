import type { AppPlugin } from './types';
import { registry } from './registry';
import { tenantConfig } from './tenant-config';
import { featureFlags } from './feature-flags';

/** Thrown when resolvePlugin is called for a feature disabled via feature flags */
export class PluginDisabledError extends Error {
  constructor(featureId: string) {
    super(`Plugin "${featureId}" is disabled via feature flags`);
    this.name = 'PluginDisabledError';
  }
}

/** Thrown when a plugin cannot be found in the registry or any tenant override */
export class PluginNotFoundError extends Error {
  constructor(featureId: string, tenantId?: string) {
    const ctx = tenantId !== undefined ? ` (tenant: "${tenantId}")` : '';
    super(`Plugin not found: "${featureId}"${ctx}`);
    this.name = 'PluginNotFoundError';
  }
}

/**
 * Resolves the correct AppPlugin for a given feature and optional tenant.
 *
 * Resolution order:
 *   1. Feature flag check       — throws PluginDisabledError if the feature is off
 *   2. Tenant override          — dynamic import, emitted as a separate Vite chunk
 *   3. Platform default         — synchronous lookup from the registry
 *   4. PluginNotFoundError      — thrown if neither exists
 *
 * @param featureId - The plugin id to resolve, e.g. 'dashboard'
 * @param tenantId  - Optional tenant identifier, e.g. 'customer-a'
 *
 * @example
 *   const plugin = await resolvePlugin('dashboard', 'customer-a');
 *   // plugin.layoutSlots?.RevenueCard is now the customer-a variant
 */
export async function resolvePlugin(
  featureId: string,
  tenantId?: string,
): Promise<AppPlugin> {
  if (!featureFlags.isEnabled(featureId)) {
    throw new PluginDisabledError(featureId);
  }

  if (tenantId !== undefined) {
    const factory = tenantConfig.getFactory(tenantId, featureId);
    if (factory !== undefined) {
      const mod = await factory();
      return mod.default;
    }
  }

  const defaultPlugin = registry.get(featureId);
  if (defaultPlugin !== undefined) {
    return defaultPlugin;
  }

  throw new PluginNotFoundError(featureId, tenantId);
}

/**
 * Resolves all plugins active for a given tenant in parallel.
 *
 * Plugin IDs are declared via tenantConfig.setPlugins() during bootstrap.
 * Each plugin follows the same resolution order as resolvePlugin():
 *   tenant override → platform default → PluginNotFoundError
 *
 * Disabled plugins (via feature flags) are silently skipped.
 *
 * @example
 *   const plugins = await resolveTenantPlugins('customer-a');
 *   const navItems = plugins.flatMap(p => p.navItems ?? []);
 */
export async function resolveTenantPlugins(
  tenantId: string,
): Promise<ReadonlyArray<AppPlugin>> {
  const pluginIds = tenantConfig.getPlugins(tenantId);
  const results = await Promise.allSettled(
    pluginIds.map((id) => resolvePlugin(id, tenantId)),
  );
  return results.flatMap((result) => {
    if (result.status === 'fulfilled') return [result.value];
    // Silently skip disabled plugins; re-throw unexpected errors
    if (result.reason instanceof PluginDisabledError) return [];
    throw result.reason;
  });
}
