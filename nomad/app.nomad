# ============================================================
# Job do Nomad do microsserviço devops-microservice
# Uso: nomad run [-var="image_tag=sha-abc1234"] nomad/app.nomad
# ============================================================
variable "image_tag" {
  description = "Tag da imagem no GHCR (ex.: main ou sha-abc1234)"
  type        = string
  default     = "main"
}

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
      name     = "devops-microservice"
      port     = "http"
      provider = "nomad"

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
        image = "ghcr.io/anaclaracn/devops-microservice:${var.image_tag}"
        ports = ["http"]
      }

      resources {
        cpu    = 100
        memory = 128
      }
    }
  }
}
