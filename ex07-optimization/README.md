# Exercice 07 : Optimisation & Multi-stage Build

Pour passer en production, une image Docker doit être :
- Légère (pour se déployer vite).
- Sécurisée (pas d'outils de dev, user non-root).

## Objectif

Créer une image optimisée pour une application TypeScript qui nécessite une étape de compilation (build).

## Situation

- L'application est écrite en TypeScript (`server.ts`).
- Elle doit être compilée en JavaScript (`npm run build`) avant de pouvoir être lancée (`npm start`).
- Si on fait tout ça dans une seule image, on se retrouve avec le code source TypeScript, le compilateur, et les `devDependencies` en production. C'est lourd et inutile.

## Instructions

1.  Placez-vous dans ce dossier.
2.  Créez un `Dockerfile` utilisant un **multi-stage build**.
    - **Stage 1 : Builder**
        - Image de base `node` (complète).
        - Copie `package.json` et installe **toutes** les dépendances (`npm install`).
        - Copie le source et lance le build (`npm run build`).
    - **Stage 2 : Runner** (Production)
        - Image de base `node:alpine` (légère).
        - Copie seulement `package.json` et installe **seulement** les dépendances de prod (`npm install --production`).
        - Copie les fichiers compilés (`dist/`) depuis le stage Builder.
        - Crée un user non-root et l'utilise (`USER node`).
        - Lance l'application.

## Vérifications attendues

- `docker build -t optimized-app .`
- `docker images` doit montrer une image `optimized-app` très légère (comparée à une image Node standard).
- Le conteneur doit tourner sans erreur.
- La commande `docker exec -it <container_id> whoami` doit retourner `node` (et non `root`).
