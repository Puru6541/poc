const WEEKLY_DATA = [
  { day: 'M', value: 42 },
  { day: 'T', value: 65 },
  { day: 'W', value: 45 },
  { day: 'T', value: 80 },
  { day: 'F', value: 55 },
  { day: 'S', value: 70 },
  { day: 'S', value: 90 },
];

const MAX_VALUE = Math.max(...WEEKLY_DATA.map((d) => d.value));

export function LeadsCard() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm h-full">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">New Leads</p>
        <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-semibold text-purple-700">
          +23.1%
        </span>
      </div>

      <p className="mt-3 text-3xl font-bold text-gray-900">3,421</p>
      <p className="mt-1 text-xs text-gray-400">Last 7 days</p>

      {/* Bar chart */}
      <div className="mt-4 flex items-end gap-1.5 h-12">
        {WEEKLY_DATA.map((d, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
            <div
              className="w-full rounded-sm"
              style={{
                height: `${(d.value / MAX_VALUE) * 100}%`,
                backgroundColor: 'var(--color-accent, #a5b4fc)',
              }}
            />
            <span className="text-[10px] text-gray-400">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
