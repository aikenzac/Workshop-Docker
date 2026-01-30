# Workshop Docker : De Zéro à Héros

Bienvenue dans ce workshop Docker destiné aux étudiants débutants et intermédiaires.
L'objectif est d'apprendre progressivement les concepts fondamentaux de Docker à travers la pratique.

## Prérequis

- Docker Desktop (ou Docker Engine + Compose) installé et lancé.
- Node.js (optionnel pour tester localement, mais recommandé).
- Un éditeur de code (VS Code recommandé).
- Un terminal.

## Comment utiliser ce repo ?

Ce repository est divisé en 7 exercices progressifs.
Chaque dossier contient une application Node.js fonctionnelle, mais **sans la configuration Docker**.
C'est à vous de la créer en suivant les instructions du `README.md` de chaque exercice.

## Liste des exercices

1.  **[ex01-first-container](./ex01-first-container)** : Lancer votre premier conteneur (sans Dockerfile).
2.  **[ex02-dockerfile](./ex02-dockerfile)** : Créer votre première image avec un `Dockerfile`.
3.  **[ex03-dockerignore](./ex03-dockerignore)** : Optimiser le contexte de build avec `.dockerignore`.
4.  **[ex04-volumes](./ex04-volumes)** : Comprendre la persistance des données avec les volumes.
5.  **[ex05-compose](./ex05-compose)** : Orchestrer une app et une base de données (Redis) avec `docker-compose`.
6.  **[ex06-compose-multiservice](./ex06-compose-multiservice)** : Architecture micro-services avancée (App + Postgres).
7.  **[ex07-optimization](./ex07-optimization)** : Multi-stage builds et optimisations avancées.

## Règles d'or

- 🚫 **Ne trichez pas !** Essayez de résoudre les problèmes par vous-même avant de chercher la solution.
- 📖 **Lisez la documentation officielle** de Docker. C'est votre meilleure amie.
- 🧹 **Nettoyez après vous**. Supprimez les conteneurs et images inutilisés (`docker system prune`).

Bon courage commandants ! 🐳