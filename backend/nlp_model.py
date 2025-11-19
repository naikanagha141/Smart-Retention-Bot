INTENT_KEYWORDS = {
    "cancel": ["cancel", "leaving", "quit", "unsubscribe", "terminate"],
    "price": ["expensive", "price", "costly", "too much", "pricing"],
    "complain": ["bad", "hate", "awful", "terrible", "issue", "problem"],
    "feedback": ["feedback", "suggestion", "improve"],
    "accept": ["ok", "fine", "accept", "continue", "deal"],
    "reject": ["no", "nope", "reject", "decline", "not interested"],
    "quit": ["bye", "goodbye", "stop", "quit"]
}

ENTITIES = {
    "price": ["price", "pricing", "expensive", "costly", "cost"],
    "service": ["service", "support"],
    "feature": ["feature", "features", "function", "option"]
}

def detect_intent(text: str) -> str:
    t = text.lower()
    if any(w in t for w in INTENT_KEYWORDS["accept"]):
        return "accept"
    if any(w in t for w in INTENT_KEYWORDS["reject"]):
        return "reject"
    if any(w in t for w in INTENT_KEYWORDS["quit"]):
        return "quit"
    if any(w in t for w in INTENT_KEYWORDS["cancel"]):
        return "cancel"
    if any(w in t for w in INTENT_KEYWORDS["price"]):
        return "complain"
    if any(w in t for w in INTENT_KEYWORDS["complain"]):
        return "complain"
    if any(w in t for w in INTENT_KEYWORDS["feedback"]):
        return "feedback"
    return "other"

def detect_sentiment(text: str) -> str:
    t = text.lower()
    neg = ["hate","angry","awful","terrible","bad","expensive","no","quit","cancel","problem","issue"]
    pos = ["love","great","good","thanks","ok","accept","continue","deal"]
    if any(w in t for w in neg):
        return "negative"
    if any(w in t for w in pos):
        return "positive"
    return "neutral"

def detect_entity(text: str) -> str | None:
    t = text.lower()
    for ent, keys in ENTITIES.items():
        if any(k in t for k in keys):
            return ent
    return None

def analyze_text(text: str) -> dict:
    return {
        "intent": detect_intent(text),
        "sentiment": detect_sentiment(text),
        "entity": detect_entity(text)
    }
