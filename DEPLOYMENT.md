# Hebergement

Ce projet est pret pour un hebergement simple avec:

- frontend React/Vite sur `Vercel`
- backend Laravel API sur `Render`

## Pourquoi cette combinaison

- Vercel est tres pratique pour un frontend Vite
- Render heberge facilement une API Laravel
- ton projet utilise actuellement `SQLite`, donc le backend doit disposer d'un stockage persistant

## 1. Heberger le backend Laravel sur Render

### Service a creer

- Type: `Web Service`
- Dossier racine: `backend/boutique_papy_ibala`
- Runtime: `PHP`

### Build command

```bash
composer install --no-dev --optimize-autoloader
php artisan storage:link
```

### Start command

```bash
php artisan serve --host=0.0.0.0 --port=$PORT
```

### Variables d'environnement

Tu peux t'appuyer sur [backend/boutique_papy_ibala/.env.render.example](</c:/Users/computer/Desktop/boutique papy ibala/backend/boutique_papy_ibala/.env.render.example>).

Les plus importantes sont:

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-backend.onrender.com
DB_CONNECTION=sqlite
DB_DATABASE=/var/data/database.sqlite
FILESYSTEM_DISK=public
SESSION_DRIVER=file
CACHE_STORE=file
QUEUE_CONNECTION=sync
```

### Stockage persistant

Important avec SQLite:

- ajoute un `Persistent Disk` dans Render
- monte-le sur `/var/data`

### Initialisation de la base

Apres le premier deploy, ouvre le shell Render et lance:

```bash
mkdir -p /var/data
touch /var/data/database.sqlite
php artisan key:generate --force
php artisan migrate --force --seed
```

## 2. Heberger le frontend React sur Vercel

### Dossier a deployer

- `frontend/boutique_papy_ibala`

### Variable d'environnement

Dans Vercel, ajoute:

```env
VITE_API_URL=https://your-backend.onrender.com/api
```

### Configuration SPA

Le fichier [frontend/boutique_papy_ibala/vercel.json](</c:/Users/computer/Desktop/boutique papy ibala/frontend/boutique_papy_ibala/vercel.json>) est deja ajoute pour que les routes React Router comme `/produits` ou `/admin/login` fonctionnent apres deploiement.

## 3. Ordre recommande

1. Heberger d'abord le backend Render
2. Recuperer l'URL publique du backend
3. Configurer `VITE_API_URL` sur Vercel
4. Deployer le frontend
5. Tester:
   - `/`
   - `/produits`
   - `/contact`
   - `/admin/login`

## 4. Point d'attention important

SQLite fonctionne bien pour:

- une demo
- un petit site vitrine
- un back-office leger

Pour un vrai trafic de production, je te recommande ensuite de migrer vers `PostgreSQL` ou `MySQL`.
