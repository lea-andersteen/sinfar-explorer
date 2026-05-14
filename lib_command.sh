# Fonction pour vérifier le statut d'une URL
check_url_status() {
    local url="$1"
    echo -e "${GREEN}➡ Vérification du statut de l'URL : $url...${NC}"

    # Récupération du code HTTP
    local status
    status=$(curl -k -L -s -o /dev/null -w "%{http_code}" "$url")

    # Analyse du code HTTP
    if [ "$status" -eq 200 ]; then
        echo -e "${GREEN}✅ La page est accessible (HTTP $status)${NC}"
    elif [ "$status" -eq 301 ] || [ "$status" -eq 302 ]; then
        echo -e "${YELLOW}➡ Redirection détectée (HTTP $status)${NC}"
    else
        echo -e "${RED}❌ La page n'est pas accessible (HTTP $status)${NC}"
    fi
}

check_container_status()
{
    echo -e "${YELLOW}=== STATUT ACTUEL DES CONTENEURS DOCKER ===${NC}"
    echo "$services"
    docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}" | grep -E "${services}"  
}
rebuild_front_end()
{
    echo -e "${GREEN}➡ Redemarrage frontend avec rebuild${NC}"
    docker compose down fmc_frontend|
    docker compose build fmc_frontend| --no-cache
    docker run --rm -it fmc_frontend| ls -l /app/dist/index.js
    docker compose up fmc_frontend| -d
}

show_logs(){
    echo -e "${GREEN}➡ Affichage des logs des conteneurs...${NC}"
    for service in "${filtered_services[@]}"; do
    echo -e "${YELLOW}🖥️ Logs ${service} ${NC}"
    docker logs "$service"
    done
    }

# Exemple d'utilisation :
# check_url_status "https://portfolio.localhost"

afficher_logo(){
# Couleurs ANSI
RED='\033[1;31m'
BLUE='\033[1;34m'
RESET='\033[0m'

# ASCII Art pour le titre
echo -e "${RED}$(figlet  -f slant -w 160 'Boiler Plate - Gestion')${RESET}"
# Sous-titre avec couleur
echo -e "${BLUE}created by Léa Andersteen${RESET}"
}

show_menu(){
    for i in "${!liste_topics[@]}"; do
        echo "$((i+1))) ${liste_topics[$i]}"
    done
}
