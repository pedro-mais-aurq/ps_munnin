# PS Munnin

MVP de prospecção semi-automática de empresas com baixa maturidade digital.

## Stack atual

- Frontend: React + Create React App + CRACO + Tailwind
- Backend: FastAPI + MongoDB/Motor
- Coleta: OpenStreetMap/Nominatim + Overpass API

## Rodar localmente

### Backend

```bash
docker compose up -d mongo
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
MONGO_URL=mongodb://localhost:27017 DB_NAME=psmuninn uvicorn server:app --reload --port 8000
```

### Frontend

```bash
cd frontend
cp .env.example .env
npm ci
npm start
```

Acesse: `http://localhost:3000`.

## Deploy

Consulte `docs/DEPLOY_CHECKLIST.md`.

Resumo:

- GitHub Pages publica apenas o frontend.
- A API FastAPI precisa estar publicada separadamente.
- O secret `REACT_APP_BACKEND_URL` deve apontar para a URL pública da API, sem `/api` no final.
