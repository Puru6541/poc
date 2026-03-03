const ROWS = [
  { month: 'Jan 2026', revenue: '$148,200', growth: '+14%', orders: 1_240, status: 'Closed', positive: true },
  { month: 'Dec 2025', revenue: '$139,800', growth: '+9%',  orders: 1_105, status: 'Closed', positive: true },
  { month: 'Nov 2025', revenue: '$128,450', growth: '+6%',  orders: 1_030, status: 'Closed', positive: true },
  { month: 'Oct 2025', revenue: '$121,100', growth: '+3%',  orders: 980,   status: 'Closed', positive: true },
  { month: 'Sep 2025', revenue: '$117,600', growth: '-1%',  orders: 945,   status: 'Closed', positive: false },
  { month: 'Aug 2025', revenue: '$118,900', growth: '+5%',  orders: 960,   status: 'Closed', positive: true },
];

const SUMMARY = [
  { label: 'Total Revenue',  value: '$773,050' },
  { label: 'Avg. Monthly',   value: '$128,842' },
  { label: 'Total Orders',   value: '6,260'    },
  { label: 'Best Month',     value: 'Jan 2026' },
];

export function ReportsPage() {
  return (
    <div>
      {/* Page header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Revenue Report</h2>
        <p className="mt-1 text-sm text-gray-500">Last 6 months — all figures in USD</p>
      </div>

      {/* Summary KPIs */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {SUMMARY.map((s) => (
          <div key={s.label} className="rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50 text-left">
              <th className="px-5 py-3.5 font-medium text-gray-500">Month</th>
              <th className="px-5 py-3.5 font-medium text-gray-500">Revenue</th>
              <th className="px-5 py-3.5 font-medium text-gray-500">Growth</th>
              <th className="px-5 py-3.5 font-medium text-gray-500">Orders</th>
              <th className="px-5 py-3.5 font-medium text-gray-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {ROWS.map((row) => (
              <tr key={row.month} className="hover:bg-gray-50">
                <td className="px-5 py-3.5 font-medium text-gray-900">{row.month}</td>
                <td className="px-5 py-3.5 text-gray-700">{row.revenue}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                      row.positive
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-600'
                    }`}
                  >
                    {row.growth}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-gray-700">{row.orders.toLocaleString()}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
