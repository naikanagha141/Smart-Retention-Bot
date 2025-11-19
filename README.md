# Smart Retention & Negotiation Chatbot (Full-Stack Demo)

## 1. Backend

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Optional: pre-train RL agent
python simulate_training.py

# Run API
python app.py  # http://127.0.0.1:5000
```

## 2. Frontend

```bash
cd ../frontend
npm install
npm run dev   # http://localhost:5173
```

If backend is on 5000 and frontend on 5173, set in `frontend/.env`:

```bash
VITE_API_BASE=http://127.0.0.1:5000
```

Then restart `npm run dev`.
