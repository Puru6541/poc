const MESSAGES = [
  { id: 1, from: 'Alice Kim', initials: 'AK', text: 'Hey, the Q1 numbers look great!', time: '9:41 AM', self: false },
  { id: 2, from: 'You', initials: 'ME', text: 'Agreed — revenue is up 18% YoY. The indigo campaign really paid off.', time: '9:42 AM', self: true },
  { id: 3, from: 'Alice Kim', initials: 'AK', text: 'Want to schedule a review call this week?', time: '9:43 AM', self: false },
  { id: 4, from: 'You', initials: 'ME', text: 'Sure, Thursday afternoon works for me.', time: '9:45 AM', self: true },
  { id: 5, from: 'Alice Kim', initials: 'AK', text: 'Perfect. I\'ll send a calendar invite.', time: '9:46 AM', self: false },
];

export function ChatPage() {
  return (
    <div className="flex h-full flex-col">
      {/* Page header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Chat</h2>
        <p className="mt-1 text-sm text-gray-500">Team conversations</p>
      </div>

      {/* Chat window */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* Thread header */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-semibold text-indigo-700">
            AK
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">Alice Kim</p>
            <p className="text-xs text-green-500">Online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {MESSAGES.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${msg.self ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {!msg.self && (
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-semibold text-indigo-700">
                  {msg.initials}
                </div>
              )}
              <div
                className={`max-w-sm rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.self
                    ? 'rounded-br-sm bg-indigo-600 text-white'
                    : 'rounded-bl-sm bg-gray-100 text-gray-800'
                }`}
              >
                {msg.text}
              </div>
              <span className="shrink-0 text-[10px] text-gray-400">{msg.time}</span>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t border-gray-100 px-4 py-3">
          <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
            />
            <button
              className="flex h-7 w-7 items-center justify-center rounded-lg text-white transition-opacity hover:opacity-80"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path d="M3.105 2.288a.75.75 0 0 0-.826.95l1.414 4.926A1.5 1.5 0 0 0 5.135 9.25h6.115a.75.75 0 0 1 0 1.5H5.135a1.5 1.5 0 0 0-1.442 1.086l-1.414 4.926a.75.75 0 0 0 .826.95 28.897 28.897 0 0 0 15.293-7.155.75.75 0 0 0 0-1.114A28.897 28.897 0 0 0 3.105 2.288Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
