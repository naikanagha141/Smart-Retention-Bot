from rl_agent import QLearningAgent, ACTIONS
from simulated_users import random_user

def train(episodes=300):
    agent = QLearningAgent(actions=ACTIONS)
    for _ in range(episodes):
        user = random_user()
        state = ("cancel", "negative", "price")
        action = agent.choose_action(state)
        reply, reward, sentiment = user.respond(action, {})
        next_state = ("cancel", sentiment, "price")
        agent.update(state, action, reward, next_state)

if __name__ == "__main__":
    train(episodes=600)
    print("Training complete. q_table.json updated.")
