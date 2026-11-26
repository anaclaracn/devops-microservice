# Nomad — Job (responsabilidade da Pessoa 2)

> Esta pasta contém a **estrutura pronta** para você implementar o job do Nomad.
> Renomeie `app.example.nomad` para `app.nomad` e ajuste os valores marcados com `TODO`.

## O que você precisa entregar (10 pts)

Um job do Nomad **corretamente configurado** para fazer o deploy da aplicação:

- [ ] `app.nomad` — job com `driver = "docker"`, rede/porta, recursos e a imagem correta.

## Informações úteis (já alinhadas no desenho)

| Item | Valor |
|---|---|
| Nome do job | `devops-microservice` |
| Driver | `docker` |
| Porta do container | `3000` |
| Health check | `GET /health` |
| Imagem | `ghcr.io/SEU_USUARIO/devops-microservice` (ajustar no `TODO`) |

## Como validar localmente (modo dev)

1. Suba o agente em modo dev:
   ```bash
   nomad agent -dev
   ```
2. Em outro terminal, rode o job:
   ```bash
   nomad run nomad/app.nomad
   ```
3. Acompanhe o status:
   ```bash
   nomad status devops-microservice
   nomad alloc status <allocation-id>
   ```
4. Acesse a aplicação na porta configurada (ex.: `http://localhost:3000`).

## Dicas

- Declare a porta no bloco `network` e a referencie no `config.ports`.
- Use um bloco `service` com um check HTTP em `/health` — demonstra integração com o service
  discovery do Nomad/Consul.
- Defina `resources` (cpu/memory) explícitos para mostrar boas práticas.
