# Exercice 01 : First Container

Cet exercice a pour but de vous familiariser avec la commande `docker run` et l'utilisation d'images officielles.

## Objectif

Lancer une application Node.js **sans écrire de Dockerfile**.
Vous allez utiliser l'image officielle `node` directement.

## Contraintes

1.  Ne touchez **pas** au code source (`server.js`).
2.  N'écrivez **pas** de `Dockerfile`.
3.  Utilisez l'image `node:18-alpine` (ou une version récente).
4.  L'application écoute sur le port `3000`.

## Instructions

1.  Placez-vous dans ce dossier (`cd ex01-first-container`).
2.  Utilisez la commande `docker run` pour :
    - Monter le code source actuel dans le conteneur (indice : `-v` ou `--mount`).
    - Exposer le port `3000` de l'hôte vers le port `3000` du conteneur (indice : `-p`).
    - Définir le répertoire de travail (indice : `-w`).
    - Installer les dépendances (`npm install`) et lancer l'app (`npm start`) (indice : commande à la fin).

## Vérifications attendues

- La commande `docker ps` doit montrer votre conteneur en cours d'exécution.
- En accédant à `http://localhost:3000`, vous devez voir "Hello from Docker Workshop Ex01!".
- En accédant à `http://localhost:3000/health`, vous devez voir `{"status":"OK"}`.
