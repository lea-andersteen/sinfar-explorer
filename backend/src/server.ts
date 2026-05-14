
import app from "./app";
import logger from "./logger";
import AppDataSource from "./config/db";
import dotenvSafe from "dotenv-safe";
// checking environment variables and ensure all required variables are set
try {
  dotenvSafe.config()
} catch (error) {
    logger.error("❌ Erreur de chargement des variables d'environnement :", error);
  process.exit(1);
}
// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
      logger.info("🚀 Serveur démarré", { port: PORT });
});
// Verify database connection
AppDataSource.initialize().then(() => {
  logger.info("✅ Connexion à la base de données établie");
})
  .catch((error) => logger.error("❌ Erreur de connexion :", error));