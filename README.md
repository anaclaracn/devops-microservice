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
                              │  (deployment.yaml + service) │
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
| **Deploy** | `deploy` | Sobe um cluster Kind e um agente Nomad (modo dev), faz o deploy da imagem `sha-<commit>` e valida `/health` em ambos. Roda só em `push` na `main` |

## Deploy (Kubernetes e Nomad)

- Manifestos Kubernetes: pasta [`k8s/`](k8s/) (ver [`k8s/README.md`](k8s/README.md)).
- Job do Nomad: pasta [`nomad/`](nomad/) (ver [`nomad/README.md`](nomad/README.md)).

### Como acessar a aplicação no Kubernetes

```bash
kubectl apply -f k8s/
kubectl rollout status deployment/devops-microservice

# Ver o Service e a NodePort atribuída (ex.: 80:3xxxx/TCP)
kubectl get svc devops-microservice

# Forma mais simples: port-forward para localhost:8080
kubectl port-forward svc/devops-microservice 8080:80
curl http://localhost:8080/health
```

Com `NodePort`, também é possível acessar via `http://<IP-do-nó>:<NodePort>`
(no Docker Desktop, `http://localhost:<NodePort>`).

### Como acessar a aplicação no Nomad

```bash
nomad agent -dev                       # em outro terminal
nomad job run nomad/app.nomad          # usa a tag "main" por padrão
nomad job run -var="image_tag=sha-abc1234" nomad/app.nomad   # tag específica
curl http://localhost:3000/health
```

> A imagem fica em `ghcr.io/anaclaracn/devops-microservice`. Para rodar fora do CI, o pacote
> precisa estar **público** no GHCR (ou o cluster precisa de credenciais de acesso).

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
├── k8s/
│   ├── deployment.yaml           # Deployment (2 réplicas, probes, recursos)
│   └── service.yaml              # Service NodePort (80 → 3000)
├── nomad/
│   └── app.nomad                 # Job Nomad (driver docker)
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
- ✅ **CI/CD**: etapas de teste, build e deploy implementadas.
- ✅ **Manifestos Kubernetes**: Deployment com probes, recursos e `securityContext`, e Service NodePort.
- ✅ **Nomad**: job com driver docker, porta, recursos e health check em `/health`.
