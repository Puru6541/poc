import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import type { CSSProperties, ComponentType, LazyExoticComponent } from 'react';
import type { AppPlugin, NavItem, RouteDefinition } from '@platform/plugin-system';
import config from '@customer-config';
import { DashboardLayout, Sidebar } from '@platform/layout-engine';

interface AppProps {
  readonly navItems: ReadonlyArray<NavItem>;
  readonly routes: ReadonlyArray<RouteDefinition>;
  readonly dashboardPlugin?: AppPlugin;
}

const pageFallback = (
  <div className="flex h-full items-center justify-center">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-gray-500" />
  </div>
);

function App({ navItems, routes, dashboardPlugin }: AppProps) {
  const cssVars = {
    '--color-primary':
      dashboardPlugin?.themeOverrides?.primaryColor ?? config.theme.primaryColor,
    '--color-accent':
      dashboardPlugin?.themeOverrides?.accentColor ??
      config.theme.accentColor ??
      config.theme.primaryColor,
  } as CSSProperties;

  const topSlot = dashboardPlugin?.layoutSlots?.['sidebarTop'] as
    | LazyExoticComponent<ComponentType>
    | undefined;
  const bottomSlot = dashboardPlugin?.layoutSlots?.['sidebarBottom'] as
    | LazyExoticComponent<ComponentType>
    | undefined;

  return (
    <div className="min-h-screen bg-gray-50" style={cssVars}>
      <header className="bg-white border-b border-gray-200 px-8 py-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: 'var(--color-primary)' }}
          />
          <h1 className="text-xl font-semibold text-gray-900">
            {config.customer} — Dashboard
          </h1>
        </div>
      </header>

      <div className="flex" style={{ minHeight: 'calc(100vh - 73px)' }}>
        <Sidebar navItems={navItems} topSlot={topSlot} bottomSlot={bottomSlot} />

        <main className="flex-1 overflow-auto p-8">
          <Routes>
            {/* Plugin-contributed pages */}
            {routes.map((route) => {
              const Page = route.element;
              return (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <Suspense fallback={pageFallback}>
                      <Page />
                    </Suspense>
                  }
                />
              );
            })}

            {/* Default: dashboard grid for all unmatched paths */}
            <Route
              path="*"
              element={<DashboardLayout config={config} plugin={dashboardPlugin} />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
