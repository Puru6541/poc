const SECTIONS = [
  {
    title: 'Profile',
    fields: [
      { label: 'Full Name',     value: 'Alex Johnson',         type: 'text'  },
      { label: 'Email Address', value: 'alex@company.com',     type: 'email' },
      { label: 'Role',          value: 'Admin',                type: 'text'  },
    ],
  },
  {
    title: 'Notifications',
    fields: [
      { label: 'Email Digests',     value: 'Weekly',  type: 'select' },
      { label: 'Slack Alerts',      value: 'Enabled', type: 'select' },
      { label: 'Mobile Push',       value: 'Enabled', type: 'select' },
    ],
  },
];

export interface SettingsPageProps {
  /** Section titles to hide — lets plugin overrides suppress irrelevant sections */
  readonly hiddenSections?: ReadonlyArray<string>;
}

export function SettingsPage({ hiddenSections = [] }: SettingsPageProps) {
  const visibleSections = SECTIONS.filter((s) => !hiddenSections.includes(s.title));

  return (
    <div className="mx-auto max-w-2xl">
      {/* Page header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">Settings</h2>
        <p className="mt-1 text-sm text-gray-500">Manage your account preferences</p>
      </div>

      <div className="space-y-6">
        {visibleSections.map((section) => (
          <div
            key={section.title}
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
          >
            {/* Section header */}
            <div className="border-b border-gray-100 px-6 py-4">
              <h3 className="text-sm font-semibold text-gray-900">{section.title}</h3>
            </div>

            {/* Fields */}
            <div className="divide-y divide-gray-100">
              {section.fields.map((field) => (
                <div
                  key={field.label}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <span className="text-sm text-gray-500">{field.label}</span>
                  <span className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-800">
                    {field.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Save button */}
        <div className="flex justify-end">
          <button
            className="rounded-xl px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: 'var(--color-primary)' }}
          >
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}
