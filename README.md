# Boutique Papy Ibala

Projet vitrine complet pour une boutique d'habillement, avec:

- un frontend `React + Vite + Tailwind CSS + React Router + Axios`
- un backend `Laravel API`
- une base de donnees `SQLite` par defaut, compatible aussi avec `MySQL`

## Structure

- `backend/boutique_papy_ibala`
- `frontend/boutique_papy_ibala`

## Fonctionnalites

- page d'accueil moderne avec hero section, produits populaires et bouton WhatsApp
- page produits avec recherche, filtre par categorie et cartes responsive
- page a propos
- page contact avec Google Maps
- dashboard admin avec connexion, CRUD produits, CRUD categories et upload d'images
- API REST Laravel consommee par le frontend React

## Installation

### 1. Backend Laravel

Se placer dans:

```powershell
cd "backend/boutique_papy_ibala"
```

Copier l'environnement si necessaire:

```powershell
Copy-Item .env.example .env
```

Le projet est maintenant configure par defaut avec SQLite.

Le fichier suivant existe deja:

```text
backend/boutique_papy_ibala/database/database.sqlite
```

Configuration backend par defaut dans `.env`:

```env
DB_CONNECTION=sqlite
```

Puis executer:

```powershell
composer install
php artisan key:generate
php artisan storage:link
php artisan migrate --seed
php artisan serve
```

API disponible par defaut sur:

```text
http://127.0.0.1:8000
```

### 2. Frontend React

Se placer dans:

```powershell
cd "frontend/boutique_papy_ibala"
```

Copier l'environnement si necessaire:

```powershell
Copy-Item .env.example .env
```

Verifier l'URL API:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Puis executer:

```powershell
npm install
npm run dev
```

Frontend disponible par defaut sur:

```text
http://127.0.0.1:5173
```

## Identifiants admin de demonstration

- Email: `admin@papyibala.com`
- Mot de passe: `password123`

## API principale

- `GET /api/products`
- `GET /api/categories`
- `POST /api/login`
- `GET /api/admin/me`
- `POST /api/logout`
- `GET|POST|PUT|DELETE /api/admin/products`
- `GET|POST|PUT|DELETE /api/admin/categories`

## Verification effectuee

- build frontend `npm run build` reussi
- lint frontend `npm run lint` reussi
- routes Laravel verifiees avec `php artisan route:list`

## Remarque

SQLite est maintenant la configuration par defaut du projet.

Si tu veux revenir plus tard a MySQL, il suffira de remplacer les variables `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` et `DB_PASSWORD` dans [backend/boutique_papy_ibala/.env](</c:/Users/computer/Desktop/boutique papy ibala/backend/boutique_papy_ibala/.env>).
