
import express, { Application } from "express";
import dotenv from "dotenv";
import cors, { CorsOptions } from "cors";
import indexRoutes from "./routes/index";
import userRoutes from "./routes/users.routes"
import helmet from "helmet";
import compression from "compression";
import { setupSwagger } from "./swagger";
import logger from "./logger";
import { errorHandler } from "./middleware/errorHandler";
import path from "path";

const app: Application = express();
// charger les variables d'environnement
dotenv.config({ path: ".env" });
// Middleware de gestion des erreurs
app.use(errorHandler)
// Configuration CORS
logger.info(`Configuration CORS avec FRONTEND_URL : ${process.env.FRONTEND_URL}`);
const corsOptions: CorsOptions = {
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};
app.use(cors(corsOptions));
// Middleware généraux pour traiter le JSON, la sécurité et la compression
app.use(express.json());
app.use(helmet());
app.use(compression());
// Configuration Swagger pour la documentation API (accessible via /api/docs)
setupSwagger(app);
// Middleware de journalisation des requêtes en utilisant Winston et la classe logger pour chaque requête entrante
app.use((req, res, next) => {
  logger.info("Requête reçue", { method: req.method, url: req.url });
  next();
});
// Servir les fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Route explicite pour favicon.ico avec en-tête Cross-Origin-Resource-Policy
app.get('/favicon.ico', (req, res) => {
  // Autoriser le cross-origin access pour le favicon
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin'); 
  res.sendFile(path.join(__dirname, '/../public', 'favicon.ico'));
});

// Routes
app.use("/api", indexRoutes);
app.use("/api/users", userRoutes)

export default app