# 🚀 Backend API Boilerplate

## 📌 Description

Ce projet est une **API REST** construite avec **Node.js**, **Express**, et **TypeScript**, intégrant :

* **TypeORM** (PostgreSQL en production, SQLite en test)
* **Zod** pour la validation des données
* **Swagger (OpenAPI 3)** pour la documentation
* **Winston** pour les logs structurés
* **Helmet**, **CORS**, **Rate Limiting**, **Compression** pour la sécurité et la performance
* **Jest + Supertest** pour les tests d’intégration

***

## ✅ Fonctionnalités

* CRUD complet pour les utilisateurs
* Authentification avec **JWT**
* Pagination, tri et filtrage
* Documentation interactive via **Swagger UI**
* Logs JSON structurés avec Winston
* Tests automatisés avec SQLite en mémoire

***

## 🛠️ Installation

```bash
cd backend
npm install
```

***

## ⚙️ Configuration

Créer un fichier `.env` :

```env
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
POSTGRES_HOST=
JWT_SECRET=
FRONTEND_URL=
```

Vous pouvez trouver un .env.example pour vous guider. Il sert également de base pour vérifier au lancement du serveur dans server.ts de la présence de toutes les variables d'environnement requises.
***

## ▶️ Lancer le projet

### En développement :

```bash
npm run dev
```

### En production :

```bash
npm run build
npm start
```

***

## 🧪 Tests

Tests avec **Jest + Supertest** et **SQLite en mémoire** :

```bash
npm test
npm run test:coverage
npm run test:watch
```

***

## 📚 Documentation API

Swagger UI disponible à :

  https://boiler-api.localhost/api/docs

***

## 📂 Structure du projet

  src/
  ├── server.ts    # Point d'entrée Express
  ├── app.ts      # Code de l'application (appelée par server.ts)
  ├── config/     # Config DB
  ├── controllers/  # Logique métier
  ├── models/     # Entités TypeORM
  ├── routes/     # Routes Express
  ├── middlewares/  # Sécurité, validation
  └── __tests__/    # Tests Jest + Supertest

***

## 🔐 Sécurité

* **Helmet** pour sécuriser les headers
* **Rate Limiting** pour limiter les requêtes
* **CORS** configuré pour les origines autorisées
* **Compression** pour optimiser les réponses

***

## ✅ Bonnes pratiques incluses

* Validation des entrées avec **Zod**
* Logs structurés JSON avec **Winston**
* Documentation OpenAPI 3
* Tests automatisés

***

## 📌 Scripts utiles

```json
"scripts": {
    "dev": "nodemon --exec ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
```

***

## 🚀 À venir

* Intégration CI/CD (GitLab)
* Monitoring avec Prometheus/Grafana

***