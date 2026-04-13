# YBoost — App Express MySQL

API REST CRUD users avec Express, TypeScript et MySQL.

## Stack
- Node.js + TypeScript
- Express 5
- MySQL2

## Installation
```bash
npm install
```

## Lancement
```bash
npm run dev
```

## Routes disponibles
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | /users | Récupérer tous les users |
| GET | /users/:id | Récupérer un user par id |
| POST | /users | Créer un user |
| PUT | /users/:id | Modifier un user |
| DELETE | /users/:id | Supprimer un user |

## Base de données
Créer une base MySQL `blog` avec la table suivante :
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);
```
