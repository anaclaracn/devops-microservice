# Nomad — Job

Job do Nomad para fazer o deploy do microsserviço.

## Entregáveis

- [x] `app.nomad`: job com `driver = "docker"`, porta estática, recursos, imagem parametrizável e health check HTTP em `/health`.

## Informações

| Item | Valor |
|---|---|
| Nome do job | `devops-microservice` |
| Driver | `docker` |
| Porta | `3000` (estática) |
| Health check | `GET /health` (service discovery nativo do Nomad, `provider = "nomad"`, sem Consul) |
| Imagem | `ghcr.io/anaclaracn/devops-microservice:${var.image_tag}` (padrão: `main`) |

## Como fazer o deploy localmente (modo dev)

1. Suba o agente em modo dev (precisa do Docker rodando):
   ```bash
   sudo nomad agent -dev
   ```
2. Em outro terminal, rode o job:
   ```bash
   nomad job run nomad/app.nomad
   # ou com uma tag específica (como o CI faz):
   nomad job run -var="image_tag=sha-abc1234" nomad/app.nomad
   ```
3. Acompanhe o status:
   ```bash
   nomad job status devops-microservice
   nomad alloc status <allocation-id>
   ```

> O pacote precisa estar **público** no GHCR para o Nomad conseguir puxar a imagem, a menos que ela
> já exista no Docker local (é o que o CI faz).

## Como acessar a aplicação

```bash
curl http://localhost:3000/health
```

## Remover

```bash
nomad job stop -purge devops-microservice
```
