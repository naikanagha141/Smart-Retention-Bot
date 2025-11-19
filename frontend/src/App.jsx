import React, { useState } from 'react'
import ChatWindow from './components/ChatWindow.jsx'
import InputBar from './components/InputBar.jsx'
import LearningPanel from './components/LearningPanel.jsx'

const API_BASE = import.meta.env.VITE_API_BASE || ''

export default function App() {
  const [messages, setMessages] = useState([])
  const [panel, setPanel] = useState({ action: null, sentiment: null, reward: null, policy: null })
  const [loading, setLoading] = useState(false)
  const [sessionId, setSessionId] = useState(() => {
    const v = localStorage.getItem('sr_session_id')
    if (v) return v
    const gen = 'sess-' + Math.random().toString(36).slice(2, 10)
    localStorage.setItem('sr_session_id', gen)
    return gen
  })
  const [error, setError] = useState(null)

  const handleSend = async (text) => {
    if (!text.trim() || loading) return
    setError(null)
    const userMsg = { id: crypto.randomUUID(), role: 'user', text, ts: Date.now() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)
    try {
      const res = await fetch(`${API_BASE}/api/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId, message: text })
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      const bot = { id: crypto.randomUUID(), role: 'bot', text: data.reply, ts: Date.now() }
      setMessages(prev => [...prev, bot])
      setPanel({
        action: data.action,
        sentiment: data.sentiment,
        reward: data.reward ?? null,
        policy: 'Q-Learning'
      })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const newSession = () => {
    const gen = 'sess-' + Math.random().toString(36).slice(2, 10)
    localStorage.setItem('sr_session_id', gen)
    setSessionId(gen)
    setMessages([])
    setPanel({ action: null, sentiment: null, reward: null, policy: null })
  }

  return (
    <div className="mx-auto max-w-7xl min-h-screen grid grid-cols-12 gap-4 p-4 lg:p-6">
      <header className="col-span-12 flex items-center justify-between">
        <h1 className="text-2xl font-bold">🤝 Smart Retention Bot</h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Session: {sessionId}</span>
          <button
            onClick={newSession}
            className="px-3 py-2 rounded-xl bg-sky-600 text-white hover:opacity-90 text-xs"
          >
            New Session
          </button>
        </div>
      </header>

      <main className="col-span-12 lg:col-span-8">
        <div className="rounded-2xl shadow-lg bg-white p-3 flex flex-col h-[78vh]">
          <ChatWindow messages={messages} loading={loading} error={error} onQuick={handleSend} />
          <InputBar disabled={loading} onSend={handleSend} />
        </div>
      </main>

      <aside className="hidden lg:block lg:col-span-4">
        <LearningPanel panel={panel} />
      </aside>

      <footer className="col-span-12 text-center text-xs text-slate-500">
        Backend base: <code>{API_BASE || '/api'}</code>
      </footer>
    </div>
  )
}
