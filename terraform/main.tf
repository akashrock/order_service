provider "kubernetes" {
  config_path = "~/.kube/config"
}

resource "kubernetes_namespace" "orders" {
  metadata {
    name = "orders"
  }
}

resource "kubernetes_deployment" "order_service" {
  metadata {
    name = "order-service"
    namespace = kubernetes_namespace.orders.metadata[0].name
  }
  spec {
    replicas = 2
    selector {
      match_labels = {
        app = "order-service"
      }
    }
    template {
      metadata {
        labels = {
          app = "order-service"
        }
      }
      spec {
        container {
          image = "order-service:latest"
          name  = "order-service"
          port {
            container_port = 3000
          }
        }
      }
    }
  }
}