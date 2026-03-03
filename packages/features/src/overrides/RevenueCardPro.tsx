/**
 * RevenueCardPro — tenant-level override for customer-a.
 *
 * Extends the base RevenueCard with a secondary KPI row (avg. order value +
 * churn rate) and a subtle indigo gradient background to differentiate it
 * visually from the default variant.
 */
export function RevenueCardPro() {
  return (
    <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-white to-indigo-50 p-6 shadow-sm h-full">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">Total Revenue</p>
        <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
          PRO +12.5%
        </span>
      </div>

      <p className="mt-3 text-3xl font-bold text-gray-900">$48,295</p>
      <p className="mt-1 text-xs text-gray-400">vs. $42,906 last month</p>

      {/* Sparkline */}
      <div className="mt-4 flex items-end gap-1 h-10">
        {[55, 40, 70, 60, 85, 75, 95].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-sm"
            style={{
              height: `${h}%`,
              backgroundColor: 'var(--color-primary, #6366f1)',
              opacity: 0.2 + (i / 6) * 0.8,
            }}
          />
        ))}
      </div>

      {/* Pro-only KPI row */}
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-indigo-100 pt-3">
        <div>
          <p className="text-xs text-gray-400">Avg. Order Value</p>
          <p className="text-sm font-semibold text-gray-900">$284</p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Churn Rate</p>
          <p className="text-sm font-semibold text-gray-900">2.3%</p>
        </div>
      </div>
    </div>
  );
}
