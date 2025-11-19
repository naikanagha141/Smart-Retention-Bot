import random

class SimUser:
    def respond(self, action, context):
        raise NotImplementedError

class AngryUser(SimUser):
    def respond(self, action, context):
        if action == "Apologize":
            return "Fine, but I still think it's bad.", -2, "negative"
        if action == "OfferDiscount":
            return "Hmm… maybe. 25% off? I might stay.", 8, "neutral"
        if action == "Escalate":
            return "Yes, escalate me.", 2, "negative"
        return "No.", -5, "negative"

class NeutralUser(SimUser):
    def respond(self, action, context):
        if action in ("OfferDiscount", "OfferUpgrade"):
            return "Okay, that sounds fair.", 10, "positive"
        if action == "AskFeedback":
            return "Price mostly.", 3, "neutral"
        return "Not sure.", 0, "neutral"

class FriendlyUser(SimUser):
    def respond(self, action, context):
        if action in ("OfferDiscount", "OfferUpgrade"):
            return "Great! I'll continue.", 12, "positive"
        return "Thanks for checking.", 4, "positive"

def random_user():
    return random.choice([AngryUser(), NeutralUser(), FriendlyUser()])
