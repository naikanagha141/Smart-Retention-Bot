import os
import time
from flask import Flask, request, jsonify
from flask_cors import CORS
from nlp_model import analyze_text
from rl_agent import QLearningAgent, ACTIONS

app = Flask(__name__)
CORS(app)

agent = QLearningAgent(actions=ACTIONS)

@app.get("/health")
def health():
    return jsonify({"status": "ok", "service": "smart-retention-backend"}), 200

@app.post("/api/message")
def api_message():
    data = request.get_json(force=True) or {}
    message = (data.get("message") or "").strip()
    session_id = data.get("session_id") or "local-session"

    if not message:
        return jsonify({"error": "Empty message"}), 400

    nlp = analyze_text(message)
    state = (nlp["intent"], nlp["sentiment"], nlp["entity"])

    action = agent.choose_action(state)
    reply = craft_reply(action, nlp)

    reward = 0
    if nlp["intent"] == "accept":
        reward += 10
    if nlp["sentiment"] == "positive":
        reward += 3
    if nlp["intent"] in ("reject", "quit"):
        reward -= 5
    if nlp["intent"] == "quit":
        reward -= 5

    next_state = state
    agent.update(state, action, reward, next_state)

    return jsonify({
        "reply": reply,
        "action": action,
        "sentiment": nlp["sentiment"],
        "reward": reward,
        "entity": nlp["entity"],
        "intent": nlp["intent"],
        "session_id": session_id,
        "meta": {"ts": int(time.time())}
    }), 200


def craft_reply(action, nlp):
    reason = nlp.get("entity") or "the service"

    if action == "Apologize":
        return f"Sorry to hear that. Could you share a bit more about what's not working with {reason}?"
    if action == "OfferDiscount":
        return "I can offer a 25% discount for the next 3 months. Would you like to continue with this offer?"
    if action == "OfferUpgrade":
        return "How about a free upgrade to our Premium plan for 2 months so you can try extra features?"
    if action == "AskFeedback":
        return "Your feedback matters. What’s the main reason you’re considering leaving—price, features, or support?"
    if action == "Escalate":
        return "I can connect you with a specialist who can review better options. Shall I escalate this right away?"
    return "I’m here to help. Could you tell me a bit more?"


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
