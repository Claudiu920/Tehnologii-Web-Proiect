-- Schema PhoneRO, Etapa 10
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS phonero
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE phonero;

DROP TABLE IF EXISTS telefoane;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE telefoane (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  pret DECIMAL(10, 2) NOT NULL,
  inStoc BOOLEAN NOT NULL DEFAULT TRUE,
  stare ENUM('nou', 'resigilat', 'second-hand') NOT NULL DEFAULT 'nou',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_telefoane_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_telefoane_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_telefoane_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES ('Smartphone'), ('Tablete'), ('Accesorii');

-- Etapa 10: utilizator demo; autentificarea vine în Etapa 11 (parola nu este folosită încă)
INSERT INTO users (id, nume, email, parola_hash)
VALUES (1, 'Utilizator Demo', 'demo@phonero.local', 'not-set-until-s11');

INSERT INTO telefoane (user_id, categorie_id, titlu, pret, inStoc, stare) VALUES
  (1, 1, 'iPhone 15 Pro', 5000, FALSE, 'nou'),
  (1, 1, 'Samsung Galaxy S24', 4000, TRUE, 'resigilat'),
  (1, 1, 'Google Pixel 8', 3000, TRUE, 'second-hand'),
  (1, NULL, 'Xiaomi 14', 3500, TRUE, 'nou');
