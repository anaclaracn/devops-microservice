# Kubernetes — Manifestos

Manifestos para fazer o deploy do microsserviço no Kubernetes.

## Entregáveis

- [x] `deployment.yaml`: Deployment com a imagem, porta, probes, réplicas, recursos e `securityContext` (não-root).
- [x] `service.yaml`: Service `NodePort` que expõe o Deployment (porta 80 → 3000).

## Informações

| Item | Valor |
|---|---|
| Nome da aplicação | `devops-microservice` |
| Porta do container | `3000` |
| Health check | `GET /health` (retorna `{"status":"ok"}`) |
| Imagem | `ghcr.io/anaclaracn/devops-microservice` (tag `main` no manifesto; `sha-<commit>` no CI) |
| Réplicas | `2` |
| Service | `NodePort`, porta `80` → `targetPort 3000` |

## Como fazer o deploy localmente

Funciona com Docker Desktop (Kubernetes habilitado), Kind ou Minikube.

```bash
kubectl apply -f k8s/
kubectl rollout status deployment/devops-microservice
kubectl get pods -l app=devops-microservice
```

Para usar uma imagem específica (como o CI faz):

```bash
kubectl set image deployment/devops-microservice \
  devops-microservice=ghcr.io/anaclaracn/devops-microservice:sha-abc1234
```

> O pacote precisa estar **público** no GHCR para o cluster conseguir puxar a imagem. No CI
> isso não é necessário: a imagem é baixada no runner e carregada no Kind com `kind load docker-image`.

## Como acessar a aplicação

```bash
# Ver o Service e a NodePort atribuída (coluna PORT(S), ex.: 80:31234/TCP)
kubectl get svc devops-microservice

# Opção 1: port-forward (funciona em qualquer cluster)
kubectl port-forward svc/devops-microservice 8080:80
curl http://localhost:8080/health

# Opção 2: NodePort direto
#   Docker Desktop: http://localhost:<NodePort>/health
#   Minikube:       minikube service devops-microservice --url
```

## Remover

```bash
kubectl delete -f k8s/
```
