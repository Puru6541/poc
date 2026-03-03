/**
 * A lightweight, synchronous feature flag store.
 *
 * Flags are boolean toggles keyed by plugin or feature ID.
 * Features are ENABLED by default — explicitly call set() to disable one.
 *
 * Can be driven by remote config, user roles, env variables, or A/B tests.
 *
 * Usage (in your app bootstrap):
 *
 *   featureFlags.set('analytics', false);              // disable a plugin
 *   featureFlags.setAll({ dashboard: true, crm: false }); // bulk configure
 */
export class FeatureFlagStore {
  readonly #flags = new Map<string, boolean>();

  /** Set a single flag. Overwrites any previously set value. */
  set(featureId: string, enabled: boolean): void {
    this.#flags.set(featureId, enabled);
  }

  /** Bulk-set multiple flags at once. */
  setAll(flags: Readonly<Record<string, boolean>>): void {
    for (const [id, enabled] of Object.entries(flags)) {
      this.#flags.set(id, enabled);
    }
  }

  /**
   * Returns true if the feature is enabled.
   * Defaults to true when no flag has been explicitly set (opt-in disabling).
   */
  isEnabled(featureId: string): boolean {
    return this.#flags.get(featureId) ?? true;
  }
}

/** Singleton feature flag store. Configure it during app bootstrap. */
export const featureFlags = new FeatureFlagStore();
