# Exercice 03 : .dockerignore

Cet exercice montre l'importance de ne pas inclure des fichiers inutiles ou sensibles dans l'image Docker.

## Objectif

Créer un fichier `.dockerignore` pour réduire la taille du contexte de build et de l'image finale.

## Situation

Ce dossier contient une application Node.js standard, mais aussi :
- `large-file.dat` : Un fichier binaire lourd (simulé 50Mo).
- `npm-debug.log` : Des logs locaux.
- `temp/` : Un dossier temporaire avec des fichiers inutiles.
- `node_modules/` : Les dépendances locales (qui ne doivent **jamais** être copiées, car elles sont installées dans le conteneur).

## Instructions

1.  Placez-vous dans ce dossier.
2.  Essayez de construire l'image **sans** `.dockerignore` (créez un Dockerfile basique similaire à l'exercice 2) :
    `docker build -t heavy-image .`
    Notez le temps et la taille envoyée au démon Docker ("Sending build context to Docker daemon").
3.  Créez un fichier `.dockerignore`.
4.  Excluez les fichiers et dossiers inutiles :
    - `node_modules`
    - `npm-debug.log`
    - `large-file.dat`
    - `temp`
    - `.git`
    - `Dockerfile` (optionnel, selon les pratiques)
5.  Reconstruisez l'image : `docker build -t light-image .`
6.  Comparez la taille du contexte envoyé.

## Vérifications attendues

- La phase "Sending build context" doit être quasi-instantanée et très légère (quelques Ko au lieu de 50Mo+).
- L'image finale ne doit pas contenir `large-file.dat` (vérifiez avec `docker run light-image ls -lh`).
