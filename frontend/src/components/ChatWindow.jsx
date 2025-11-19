import React, { useEffect, useRef } from 'react'

const samples = [
  'I want to cancel my subscription.',
  "It's too expensive.",
  "I don't need it anymore."
]

export default function ChatWindow({ messages, loading, error, onQuick }) {
  const boxRef = useRef(null)

  useEffect(() => {
    if (boxRef.current) {
      boxRef.current.scrollTop = boxRef.current.scrollHeight
    }
  }, [messages, loading])

  return (
    <div className="flex-1 overflow-hidden flex flex-col">
      <div
        ref={boxRef}
        className="flex-1 overflow-y-auto px-2 space-y-2"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 gap-2">
            <div className="text-sm">Try a sample prompt:</div>
            <div className="flex gap-2 flex-wrap justify-center">
              {samples.map((s) => (
                <button
                  key={s}
                  className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-xs"
                  onClick={() => onQuick(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`w-full flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[78%] px-4 py-3 rounded-2xl ${
                m.role === 'user'
                  ? 'bg-sky-600 text-white rounded-br-md'
                  : 'bg-slate-100 text-slate-900 rounded-bl-md'
              }`}
            >
              <div className="text-xs opacity-70">
                {new Date(m.ts).toLocaleTimeString()}
              </div>
              <div className="whitespace-pre-wrap">{m.text}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="w-full flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-slate-100 text-slate-900 rounded-bl-md">
              <span className="animate-pulse">•••</span>
            </div>
          </div>
        )}

        {error && (
          <div className="w-full flex justify-center">
            <div className="px-3 py-2 text-sm text-red-700 bg-red-50 rounded-lg border border-red-200">
              Error: {error}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
