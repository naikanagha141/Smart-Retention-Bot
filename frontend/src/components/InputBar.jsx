import React, { useState } from 'react'

export default function InputBar({ disabled, onSend }) {
  const [text, setText] = useState('')

  const submit = () => {
    const t = text.trim()
    if (!t) return
    onSend(t)
    setText('')
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div className="mt-2 border-t pt-2">
      <div className="flex gap-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={disabled}
          placeholder="Type your message..."
          rows={2}
          className="flex-1 resize-none rounded-xl border p-2 focus:outline-none focus:ring text-sm"
        />
        <button
          onClick={submit}
          disabled={disabled || !text.trim()}
          className="px-4 py-2 rounded-xl bg-sky-600 text-white disabled:opacity-50 text-sm"
        >
          Send
        </button>
      </div>
    </div>
  )
}
