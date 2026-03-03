import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
// Bootstrap must run before resolveTenantPlugins — registers defaults + tenant overrides
import './plugin-bootstrap';
import config from '@customer-config';
import { resolveTenantPlugins } from '@platform/plugin-system';
import type { AppPlugin, NavItem, RouteDefinition } from '@platform/plugin-system';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found in document');
}

// Resolve all active plugins for this tenant before mounting React.
// Top-level await is supported by Vite in ESM entry modules.
const plugins: ReadonlyArray<AppPlugin> = await resolveTenantPlugins(config.tenantId);

// Aggregate nav items from all plugins and sort by order field
const navItems: ReadonlyArray<NavItem> = plugins
  .flatMap((p) => p.navItems ?? [])
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

// The dashboard plugin drives the main layout grid
const dashboardPlugin: AppPlugin | undefined = plugins.find((p) => p.id === 'dashboard');

// Aggregate routes from all plugins — each plugin owns its own pages
const routes: ReadonlyArray<RouteDefinition> = plugins.flatMap((p) => p.routes ?? []);

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App navItems={navItems} routes={routes} dashboardPlugin={dashboardPlugin} />
    </BrowserRouter>
  </StrictMode>
);
