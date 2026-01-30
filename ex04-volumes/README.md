# Exercice 04 : Volumes

Comprendre la persistance des données.
Les conteneurs sont éphémères : quand on les supprime, on perd les données écrites à l'intérieur.
Sauf si on utilise les volumes.

## Objectif

Lancer l'application et persister le fichier de logs qu'elle génère (`/data/output.txt`).

## Situation

- L'application écrit toutes les 5 secondes dans `/data/output.txt`.
- Elle affiche le contenu de ce fichier sur la route `/`.
- Si vous relancez le conteneur sans volume, le fichier est perdu.

## Instructions

1.  Créez le Dockerfile pour cette application (similaire à ex02).
    - **Attention** : L'app s'attend à ce que le dossier `/data` existe ou soit monté.
    - Vous pouvez créer le dossier dans le Dockerfile (`RUN mkdir -p /data`), mais ce n'est pas strictement nécessaire si le volume le monte.
2.  Construisez l'image : `docker build -t volume-app .`
3.  Lancez le conteneur **sans** volume :
    - `docker run -d -p 3000:3000 --name no-vol volume-app`
    - Attendez 10 secondes, rafraîchissez la page. Vous devriez voir des logs.
    - Supprimez le conteneur : `docker rm -f no-vol`
    - Relancez-le. Les logs ont disparu (repartis de zéro).
4.  Lancez le conteneur **avec** un volume nommé :
    - Créez un volume : `docker volume create my-app-data`
    - Lancez le conteneur en montant ce volume sur `/data` : `docker run -d -p 3000:3000 -v my-app-data:/data --name with-vol volume-app`
    - Attendez, supprimez le conteneur, relancez-le avec le même volume.
    - Les données doivent être conservées !

## Vérifications attendues

- Après suppression et recréation du conteneur (avec le même volume), les anciens logs doivent toujours être présents sur la page web.
