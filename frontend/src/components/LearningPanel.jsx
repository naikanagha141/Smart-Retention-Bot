import React from 'react'

export default function LearningPanel({ panel }) {
  return (
    <div className="rounded-2xl shadow-lg bg-white p-4 space-y-3 h-[78vh]">
      <h2 className="text-lg font-semibold mb-1">Learning Panel</h2>
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl border bg-slate-50">
          <div className="text-xs uppercase text-slate-500">Action</div>
          <div className="text-base">{panel.action ?? '—'}</div>
        </div>
        <div className="p-3 rounded-xl border bg-slate-50">
          <div className="text-xs uppercase text-slate-500">Sentiment</div>
          <div className="text-base">{panel.sentiment ?? '—'}</div>
        </div>
        <div className="p-3 rounded-xl border bg-slate-50">
          <div className="text-xs uppercase text-slate-500">Reward</div>
          <div className="text-base">{panel.reward ?? '—'}</div>
        </div>
        <div className="p-3 rounded-xl border bg-slate-50">
          <div className="text-xs uppercase text-slate-500">Policy</div>
          <div className="text-base">{panel.policy ?? '—'}</div>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-2">
        The RL agent uses epsilon-greedy Q-Learning and updates its Q-table online.
        You can later plug in a DQN or a more advanced algorithm.
      </p>
    </div>
  )
}
