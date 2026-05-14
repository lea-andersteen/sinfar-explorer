
#!/bin/bash
source ./lib_command.sh
source ./lib_colors.sh

liste_topics=("demarrer_containers" "arrêter_containers" "demarrer_serveurs" "arreter_serveurs" "statut_url" "statut_conteneurs" "afficher_logs")
liste_services=($(grep -E '^[[:space:]]+[a-zA-Z0-9_-]+:' compose.yml | awk -F: '{print $1}' | sed 's/^[ \t]*//'))
echo "Services trouvés :"
filtered_services=()
for service in "${liste_services[@]}"; do
    if [[ $service == boiler_* ]] && [[ $service != "boiler_network" ]]; then
        filtered_services+=("$service")
    fi
done

for service in "${filtered_services[@]}"; do
    echo " - $service"
done
IFS="|"
services="${filtered_services[*]}"
unset IFS


while true; do
    check_container_status
    show_menu
    echo "q) Quitter"
    echo -n "Choisissez une option [1-9] / q : "
    read choix

    case $choix in
        1)
            echo -e "${GREEN}➡ Lancement des serveurs...${NC}"
            docker-compose up -d
            ;;
        2)
            echo -e "${GREEN}➡ Arrêt des serveurs...${NC}"
            docker-compose down
            ;;
        3)
            echo -e "${GREEN}➡ Vérification du statut des URL...${NC}"
            check_url_status "https://traefik.localhost"
            check_url_status "https://courses.localhost"
            check_url_status "https://coursesdb.localhost"
            ;;
        4)
            check_container_status          
            ;;
        5)
            check_container_status 
            ;;
        6)
            check_container_status
            ;;
        7)
            show_logs
            ;;
    
        q)
            echo -e "${RED}$(figlet  -f slant -w 160 'Au revoir !')${RESET}"
            exit 0
            ;;
        *)
            echo -e "${RED}❌ Option invalide, veuillez réessayer.${NC}"
            ;;
    esac
    echo ""
done
