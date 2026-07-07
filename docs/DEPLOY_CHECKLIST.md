# PS Munnin — Checklist de Deploy

## Frontend — GitHub Pages

1. Subir os arquivos corrigidos no repositório.
2. Conferir se o workflow `.github/workflows/deploy-frontend.yml` está presente.
3. No GitHub, acessar `Settings > Pages` e selecionar `GitHub Actions` como fonte de deploy.
4. Criar o secret `REACT_APP_BACKEND_URL` em `Settings > Secrets and variables > Actions`.
   - Valor local não serve em produção.
   - O valor deve ser a URL pública do backend, sem `/api` no final.
   - Exemplo: `https://psmunnin-api.onrender.com`.
5. Fazer push para `main`, `develop` ou `correcao`, ou executar o workflow manualmente.

## Backend — API FastAPI

O GitHub Pages não executa backend. A API precisa ficar em Render, Railway, VPS, Fly.io ou serviço equivalente.

Variáveis obrigatórias em produção:

```env
MONGO_URL=mongodb+srv://USUARIO:SENHA@CLUSTER.mongodb.net/?retryWrites=true&w=majority
DB_NAME=psmuninn
CORS_ORIGINS=https://SEU_USUARIO.github.io,https://SEU_USUARIO.github.io/NOME_DO_REPOSITORIO
```

Endpoint de saúde:

```txt
GET /api/health
```

Resposta esperada:

```json
{ "status": "ok" }
```

## Testes antes do deploy

Frontend:

```bash
cd frontend
npm ci
REACT_APP_BACKEND_URL=http://localhost:8000 CI=false npm run build
```

Backend:

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
MONGO_URL=mongodb://localhost:27017 DB_NAME=psmuninn uvicorn server:app --reload --port 8000
```

## Correções aplicadas neste pacote

- Removida dependência privada da Emergent que quebrava `npm ci` em CI/CD.
- Removida dependência direta de `lodash`, pois não era usada no código do frontend.
- Frontend ajustado para GitHub Pages com `HashRouter` e `homepage: "."`.
- Workflow de GitHub Pages adicionado.
- Tratamento de erro do frontend endurecido para não quebrar quando o backend retorna erro estruturado.
- Backend ajustado para aceitar `advocacias` com `office=lawyer` e `amenity=lawyer`.
- Backend recebeu fallback de busca para cidades pequenas quando o Overpass não retorna empresas pela caixa da cidade.
- `requirements.txt` do backend foi reduzido para dependências realmente usadas.
- `.env.example`, `Dockerfile` e `docker-compose.yml` adicionados.
