export function AnalyticsCard() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm h-full">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">Active Users</p>
        <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
          +8.2%
        </span>
      </div>

      <p className="mt-3 text-3xl font-bold text-gray-900">12,847</p>
      <p className="mt-1 text-xs text-gray-400">74% of monthly target</p>

      {/* Progress bar */}
      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: '74%',
            backgroundColor: 'var(--color-primary, #6366f1)',
          }}
        />
      </div>

      {/* Breakdown */}
      <div className="mt-3 flex justify-between text-xs text-gray-400">
        <span>Mobile: 58%</span>
        <span>Desktop: 42%</span>
      </div>
    </div>
  );
}
