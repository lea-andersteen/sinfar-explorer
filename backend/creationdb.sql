
-- Créer la base de données si elle n'existe pas
CREATE DATABASE IF NOT EXISTS boiler;

-- Se connecter à la base (dans psql : \c boiler)

-- Créer la table user uniquement si elle n'existe pas
CREATE TABLE IF NOT EXISTS "user" (
    id_user SERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
