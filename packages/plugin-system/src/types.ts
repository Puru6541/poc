import type { ComponentType, LazyExoticComponent, ReactNode } from 'react';

/**
 * A simplified route definition (no react-router dependency).
 * Replace `element` with react-router's RouteObject if you add react-router-dom.
 */
export interface RouteDefinition {
  readonly path: string;
  readonly element: LazyExoticComponent<ComponentType>;
  readonly children?: ReadonlyArray<RouteDefinition>;
}

/** Navigation link contributed by a plugin to the app shell */
export interface NavItem {
  readonly label: string;
  readonly path: string;
  /** Optional icon rendered before the label in the sidebar */
  readonly icon?: ReactNode;
  /** Relative sort order among nav items — lower values appear first */
  readonly order?: number;
}

/** Design tokens a plugin may partially override at runtime */
export interface ThemeTokens {
  readonly primaryColor: string;
  readonly accentColor?: string;
  readonly fontFamily?: string;
  readonly borderRadius?: string;
}

/**
 * The core plugin contract.
 *
 * A plugin is a self-contained unit of functionality that contributes
 * routes, navigation, layout slots, and/or theme overrides to the host app.
 * All fields except `id` are optional — plugins declare only what they need.
 */
export interface AppPlugin {
  /** Unique, stable identifier — e.g. 'dashboard', 'analytics', 'crm' */
  readonly id: string;
  /** Route definitions this plugin contributes to the app router */
  readonly routes?: ReadonlyArray<RouteDefinition>;
  /** Nav items this plugin adds to the app shell */
  readonly navItems?: ReadonlyArray<NavItem>;
  /**
   * Named component slots this plugin fills in the layout engine.
   * Keys correspond to FeatureKey values in DashboardConfig rows.
   */
  readonly layoutSlots?: Readonly<Record<string, LazyExoticComponent<ComponentType>>>;
  /** Partial design token overrides applied when this plugin is active */
  readonly themeOverrides?: Partial<ThemeTokens>;
}

/**
 * A dynamic-import factory for a plugin module.
 * The resolved module must carry a default export of type AppPlugin.
 *
 * @example
 *   const factory: PluginFactory = () => import('./plugins/dashboard.customer-a');
 */
export type PluginFactory = () => Promise<{ readonly default: AppPlugin }>;

/** Maps feature IDs to override factories for a single tenant */
export type TenantPluginMap = Partial<Record<string, PluginFactory>>;
