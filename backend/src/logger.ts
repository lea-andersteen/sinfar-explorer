
import { createLogger, format, transports } from "winston";

const logger = createLogger({
  level: "info", // niveaux : error, warn, info, http, verbose, debug, silly
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.json() // ✅ Format structuré JSON
  ),
  transports: [
    new transports.Console(), // Affiche dans la console
    new transports.File({ filename: "logs/app.log" }) // Sauvegarde dans un fichier
  ],
});

export default logger;
