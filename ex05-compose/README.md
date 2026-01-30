# Exercice 05 : Docker Compose

La magie de Docker opère vraiment quand on connecte plusieurs conteneurs entre eux.
Ici, notre application a besoin d'une base de données Redis pour compter le nombre de visites.

## Objectif

Créer un fichier `docker-compose.yml` pour lancer à la fois l'application Node.js et une instance Redis.

## Situation

- L'application (`server.js`) tente de se connecter à un hôte nommé `redis`.
- Elle échouera si Redis n'est' pas accessible.

## Instructions

1.  Créez un `Dockerfile` pour l'application (comme d'habitude).
2.  Créez un fichier `docker-compose.yml` à la racine de cet exercice qui définit deux services :
    - `app` : construit à partir du Dockerfile courant, expose le port 3000.
    - `redis` : utilise l'image officielle `redis:alpine`.
3.  Lancez le tout avec `docker-compose up` (ou `docker compose up`).
4.  L'application devrait pouvoir se connecter à Redis grâce au réseau créé automatiquement par Compose.

## Vérifications attendues

- En accédant à `http://localhost:3000`, vous devez voir le compteur de visites s'incrémenter à chaque rafraîchissement.
- Si vous arrêtez les conteneurs et les relancez, le compteur est-il préservé ? (Non, car Redis ne persiste pas les données par défaut sans volume, c'est normal pour cet exercice).
