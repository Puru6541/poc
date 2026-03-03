import type { AppPlugin } from './types';

/**
 * Stores and manages default (platform-level) plugins.
 * Tenant overrides are handled separately by TenantConfigStore.
 *
 * Resolution priority (enforced in resolver.ts):
 *   1. Tenant override  ← highest priority
 *   2. Default plugin   ← fallback
 */
export class PluginRegistry {
  readonly #plugins = new Map<string, AppPlugin>();

  /**
   * Register a default plugin. If a plugin with the same id already exists,
   * it is replaced.
   */
  register(plugin: AppPlugin): void {
    this.#plugins.set(plugin.id, plugin);
  }

  /** Look up a default plugin by id. Returns undefined if not registered. */
  get(id: string): AppPlugin | undefined {
    return this.#plugins.get(id);
  }

  /** Whether a plugin with this id has been registered. */
  has(id: string): boolean {
    return this.#plugins.has(id);
  }

  /** Read-only snapshot of all registered default plugins, keyed by id. */
  getAll(): ReadonlyMap<string, AppPlugin> {
    return this.#plugins;
  }
}

/**
 * Singleton plugin registry.
 * Call registry.register(plugin) during app bootstrap before resolvePlugin().
 */
export const registry = new PluginRegistry();
