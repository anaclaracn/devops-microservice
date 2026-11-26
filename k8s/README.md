# Kubernetes — Manifestos (responsabilidade da Pessoa 2)

> Esta pasta contém a **estrutura pronta** para você implementar os manifestos Kubernetes
> do microsserviço. Renomeie os arquivos `.example` removendo o sufixo e ajuste os valores
> marcados com `TODO`.

## O que você precisa entregar (10 pts)

Os manifestos devem ser **corretos e suficientes** para fazer o deploy da aplicação no Kubernetes.
No mínimo:

- [ ] `deployment.yaml` — Deployment com a imagem, porta, probes e réplicas.
- [ ] `service.yaml` — Service que expõe o Deployment.

Opcional (diferencial, se quiser mostrar mais domínio):

- [ ] `namespace.yaml` — Namespace isolado para a aplicação.
- [ ] `configmap.yaml` — Configuração externalizada (ex.: porta).

## Informações úteis (já alinhadas no desenho)

| Item | Valor |
|---|---|
| Nome da aplicação | `devops-microservice` |
| Porta do container | `3000` |
| Health check | `GET /health` (retorna `{"status":"ok"}`) |
| Imagem | `ghcr.io/SEU_USUARIO/devops-microservice` (ajustar no `TODO`) |

## Como validar localmente (Docker Desktop)

1. Habilite o Kubernetes no Docker Desktop (Preferences → Kubernetes → Enable).
2. Aplique os manifestos:
   ```bash
   kubectl apply -f k8s/
   ```
3. Verifique o estado:
   ```bash
   kubectl get pods
   kubectl get svc
   ```
4. Acesse a aplicação (depende do tipo de Service — `LoadBalancer` expõe em `localhost`).

## Dicas

- Use `readinessProbe` e `livenessProbe` apontando para `/health` — isso demonstra que a
  aplicação é "K8s-friendly".
- Use `matchLabels` no selector idêntico aos `labels` do template (o Kubernetes exige).
- Para Docker Desktop, `type: LoadBalancer` já funciona; para Kind, prefira `NodePort`.
