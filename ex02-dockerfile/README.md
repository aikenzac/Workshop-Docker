# Exercice 02 : Ecrire un Dockerfile

Cet exercice a pour but de créer votre première image Docker personnalisée.

## Objectif

Écrire un fichier `Dockerfile` complet pour containeriser cette application Node.js.

## Contraintes

Votre `Dockerfile` doit :
1.  Partir d'une image de base `node` (version stable ou alpine).
2.  Définir un répertoire de travail (`WORKDIR`).
3.  Copier **d'abord** les fichiers de définition des dépendances (`package.json`).
4.  Installer les dépendances (`npm install`).
5.  Copier le reste du code source.
6.  Exposer le port `3000`.
7.  Définir la commande de démarrage (`CMD` ou `ENTRYPOINT`).

## Instructions

1.  Placez-vous dans ce dossier (`cd ex02-dockerfile`).
2.  Créez un fichier nommé `Dockerfile`.
3.  Remplissez-le en respectant les contraintes.
4.  Construisez l'image : `docker build -t my-first-image .`
5.  Lancez un conteneur basé sur cette image : `docker run -p 3000:3000 my-first-image`

## Vérifications attendues

- La commande `docker images` doit lister `my-first-image`.
- L'application doit être accessible sur `http://localhost:3000`.
