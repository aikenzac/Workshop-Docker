# Exercice 06 : Compose Multiservice & Env Vars

Cet exercice complexifie l'usage de docker-compose avec une base de données relationnelle (Postgres), des variables d'environnement, et des scripts d'initialisation.

## Objectif

Connecter l'application Node.js à une base PostgreSQL.

## Situation

- L'application utilise `pg` pour se connecter.
- Elle a **besoin** des variables d'environnement suivantes :
    - `DB_USER`
    - `DB_HOST`
    - `DB_NAME`
    - `DB_PASSWORD`
- Un script `init.sql` est fourni pour créer la table `users` et insérer des données au démarrage de la base.

## Instructions

1.  Dockerfile pour l'app (classique).
2.  `docker-compose.yml` :
    - Service `app` :
        - Dépend de `db` (`depends_on`).
        - Définit les variables d'environnement (environment).
    - Service `db` :
        - Image `postgres:15-alpine`.
        - Définit les variables d'environnement pour configurer l'utilisateur root/password/db par défaut (voir doc officielle de l'image postgres).
        - Volume pour la persistance des données (`pgdata:/var/lib/postgresql/data`).
        - Volume pour l'initialisation : monter `init.sql` dans `/docker-entrypoint-initdb.d/init.sql`.

## Vérifications attendues

- `docker-compose up` lance tout sans erreur.
- Sur `http://localhost:3000`, vous voyez une réponse JSON avec la liste des utilisateurs (Alice, Bob, Charlie).
