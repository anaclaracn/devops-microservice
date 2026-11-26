# devops-microservice

Microsserviço de exemplo em **Node.js + Express** para o **Trabalho Final de DevOps**.
Demonstra um fluxo completo de **CI/CD** (teste → build → deploy) com entrega em
**Kubernetes** e **Nomad**.

## Arquitetura

```
                              ┌─────────────────────────────┐
   git push (main) ─────────▶ │   GitHub Actions (CI/CD)   │
                              │  1. Test   (npm test)       │
                              │  2. Build  (Docker → GHCR)  │
                              │  3. Deploy (K8s + Nomad)    │
                              └──────────────┬──────────────┘
                                             │ imagem no GHCR
                              ┌──────────────▼──────────────┐
                              │  Kubernetes  │     Nomad     │
                              │  (deploy.yaml + service)     │
                              │  (job app.nomad)             │
                              └──────────────┬──────────────┘
                                             │
                              ┌──────────────▼──────────────┐
                              │  devops-microservice :3000  │
                              │  GET /health                 │
                              │  GET /api/products           │
                              └─────────────────────────────┘
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) 22 LTS
- [Docker](https://www.docker.com/) (para build da imagem e deploy local)
- Git

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar os testes
npm test

# Subir a aplicação (http://localhost:3000)
npm start
```

Endpoints disponíveis:

| Método | Rota | Descrição |
|---|---|---|
| GET | `/health` | Health check (usado pelas probes K8s/Nomad) |
| GET | `/api/products` | Lista produtos |
| GET | `/api/products/:id` | Retorna um produto |
| POST | `/api/products` | Cria um produto (`{ "name": "...", "price": 0.0 }`) |

Exemplo rápido:

```bash
curl http://localhost:3000/health
# {"status":"ok","service":"devops-microservice","uptime":0.12}
```

## Como buildar a imagem Docker

```bash
docker build -t devops-microservice .
docker run --rm -p 3000:3000 devops-microservice
```

O `Dockerfile` usa **multi-stage build** (`node:22-alpine`) e roda como usuário não-root.

## Pipeline de CI/CD

O pipeline está em [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) e dispara a cada
`push` ou `pull_request` na branch `main`:

| Etapa | Job | O que faz |
|---|---|---|
| **Teste** | `test` | `npm ci` + `npm test` (Jest + supertest) |
| **Build** | `build` | Build da imagem e push para o **GHCR** (`ghcr.io/<owner>/devops-microservice`) |
| **Deploy** | `deploy` | Aplica manifestos K8s e job Nomad (implementado pela Pessoa 2) |

## Deploy (Kubernetes e Nomad)

- Manifestos Kubernetes: pasta [`k8s/`](k8s/) (ver [`k8s/README.md`](k8s/README.md)).
- Job do Nomad: pasta [`nomad/`](nomad/) (ver [`nomad/README.md`](nomad/README.md)).

> **Observação:** os arquivos `.example` nessas pastas são **esboços** da estrutura. A
> implementação final dos manifestos K8s e do job Nomad é responsabilidade da **Pessoa 2** da dupla.

## Estrutura do repositório

```
.
├── .github/workflows/ci-cd.yml   # Pipeline CI/CD
├── src/
│   ├── app.js                    # App Express (rotas)
│   ├── server.js                 # Entrypoint (listen)
│   └── routes/products.js        # Rotas de /api/products
├── test/app.test.js              # Testes (Jest + supertest)
├── Dockerfile                    # Build multi-stage
├── k8s/                          # Manifestos Kubernetes (Pessoa 2)
├── nomad/                        # Job Nomad (Pessoa 2)
├── package.json
└── README.md
```

## Divisão de tarefas da dupla

| Responsabilidade | Pessoa |
|---|---|
| Microsserviço + Dockerfile + README | Pessoa 1 |
| Pipeline CI/CD — etapas de **teste** e **build** | Pessoa 1 |
| Pipeline CI/CD — etapa de **deploy** | Pessoa 2 |
| Manifestos Kubernetes | Pessoa 2 |
| Job Nomad | Pessoa 2 |

## Critérios atendidos

- ✅ **Microsserviço e repositório**: backend funcionando, código organizado e README com instruções.
- ✅ **CI/CD**: etapas de teste e build implementadas; deploy esboçado para a dupla completar.
- 🔲 **Manifestos Kubernetes** e **Nomad**: estrutura pronta, a finalizar pela Pessoa 2.
