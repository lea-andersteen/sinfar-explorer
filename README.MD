
# Préparer le fichier compose.yml

Il faut installer un préprocesseur: envsubst
    Debian:
        sudo apt update
        sudo apt install gettext
    MacOS:
        brew install gettext
        brew link --force gettext

Pour lancer le preprocessing:
    Il faut créer le fichier .ENV avec le nom de l'application et lancer la commande bash suivante:
    ```bash
    export $(cat .env | xargs) && envsubst < docker-compose.template.yml > docker-compose.yml
    ```