import json
import os
import random
from collections import defaultdict

ACTIONS = ["Apologize", "OfferDiscount", "OfferUpgrade", "AskFeedback", "Escalate"]
Q_TABLE_PATH = os.path.join(os.path.dirname(__file__), "data", "q_table.json")

class QLearningAgent:
    def __init__(self, actions, alpha=0.3, gamma=0.9, epsilon=0.15):
        self.actions = actions
        self.alpha = alpha
        self.gamma = gamma
        self.epsilon = epsilon
        self.q = defaultdict(lambda: {a: 0.0 for a in self.actions})
        self._load()

    def _state_key(self, state):
        return str(tuple(state))

    def choose_action(self, state):
        skey = self._state_key(state)
        if random.random() < self.epsilon:
            return random.choice(self.actions)
        qvals = self.q[skey]
        return max(qvals, key=qvals.get)

    def update(self, state, action, reward, next_state):
        skey = self._state_key(state)
        nkey = self._state_key(next_state)
        qsa = self.q[skey][action]
        max_next = max(self.q[nkey].values()) if self.q[nkey] else 0.0
        new_q = qsa + self.alpha * (reward + self.gamma * max_next - qsa)
        self.q[skey][action] = new_q
        self._save()

    def _save(self):
        try:
            with open(Q_TABLE_PATH, "w") as f:
                json.dump(self.q, f)
        except Exception:
            pass

    def _load(self):
        if os.path.exists(Q_TABLE_PATH):
            try:
                with open(Q_TABLE_PATH, "r") as f:
                    data = json.load(f)
                    self.q = defaultdict(lambda: {a: 0.0 for a in self.actions})
                    for k, v in data.items():
                        row = {a: float(v.get(a, 0.0)) for a in self.actions}
                        self.q[k] = row
            except Exception:
                pass
