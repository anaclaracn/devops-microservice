# ============================================================
# Job do Nomad (ESBOÇO — Pessoa 2)
# Renomeie para "app.nomad" e ajuste os TODOs.
# ============================================================
job "devops-microservice" {
  datacenters = ["dc1"]
  type        = "service"

  group "web" {
    count = 1

    network {
      port "http" {
        static = 3000
      }
    }

    service {
      name = "devops-microservice"
      port = "http"

      check {
        type     = "http"
        path     = "/health"
        interval = "10s"
        timeout  = "2s"
      }
    }

    task "server" {
      driver = "docker"

      config {
        # TODO: substituir pelo caminho real da imagem no GHCR.
        image = "ghcr.io/SEU_USUARIO/devops-microservice:latest"
        ports = ["http"]
      }

      resources {
        cpu    = 100
        memory = 128
      }
    }
  }
}
