# Smart-Logistics — Plateforme de Gestion de Livraison

## Architecture
- **Service Commandes** : FastAPI + PostgreSQL (port 8000)
- **Service Livraisons** : Apollo Server GraphQL + MongoDB (port 4000)
- **Monitoring** : Portainer (port 9000)

## Prérequis
- Docker Engine 24+
- Docker Swarm activé

---

## 1. Construire les images Docker
```bash
docker build -t smart-logistics/commandes:latest ./services-commandes
docker build -t smart-logistics/livraisons:latest ./services-livraisons
```

## 2. Initialiser Docker Swarm
```bash
# Sur la machine manager (ou en local)
docker swarm init
```

> Si plusieurs machines : copier le token affiché et l'exécuter sur les workers avec `docker swarm join`.

## 3. Déployer la Stack
```bash
docker stack deploy -c docker-stack.yml smart-logistics
```

## 4. Vérifier les services
```bash
# Lister tous les services et leurs replicas
docker service ls

# Voir les logs d'un service
docker service logs smart-logistics_service-commandes
```

## 5. Accès aux interfaces

| Service | URL |
|---------|-----|
| API Commandes (REST) | http://localhost:8000/docs |
| API Livraisons (GraphQL) | http://localhost:4000/graphql |
| Portainer (Monitoring) | http://localhost:9000 |

## 6. Test de résilience
```bash
# Lister les conteneurs en cours
docker ps

# "Tuer" un conteneur manuellement
docker rm -f <container_id>

# Vérifier que Swarm recrée automatiquement le replica
docker service ls   # le nombre de replicas reste à 3
```

## 7. Supprimer la Stack
```bash
docker stack rm smart-logistics
docker swarm leave --force
```