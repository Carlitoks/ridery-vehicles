# Ridery - Vehicle Management System

Sistema de administración de vehículos para una empresa de ride-hailing.

## Tecnologías

**Frontend:** Vue 3, Vuetify 3, Pinia, Vue Router, Axios

**Backend:** Node.js, Express, Mongoose, JWT, bcryptjs

**DB:** MongoDB

## Requisitos

- Node.js v18+
- MongoDB (local o Atlas)
- pnpm
- Docker y Docker Compose (opcional)

## Instalación

```bash
# Clonar repo
git clone https://github.com/carlitoks/ridery-vehicles.git
cd ridery-vehicles

# Backend
cd backend
pnpm install
cp .env.example .env
# editar .env con tu config de MongoDB

# Frontend
cd ../frontend
pnpm install
cp .env.example .env
```

## Configuración

### Backend (.env)

```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ridery_vehicles
JWT_SECRET=cambiar-en-produccion
JWT_EXPIRES_IN=24h
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:3000/api
```

## Ejecutar

```bash
# Terminal 1 - Backend
cd backend
pnpm dev

# Terminal 2 - Seed (opcional, solo la primera vez)
cd backend
pnpm seed

# Terminal 3 - Frontend
cd frontend
pnpm dev
```

Backend: http://localhost:3000
Frontend: http://localhost:5173

## Docker

```bash
# levantar todo
docker compose up --build

# seed (en otro terminal)
docker compose exec backend node src/seeds/seed.js

# bajar
docker compose down
```

App: http://localhost
Backend: http://localhost:3000

## API Endpoints

### Auth
- POST `/api/auth/register` - Registrar usuario
- POST `/api/auth/login` - Login
- GET `/api/auth/me` - Usuario actual (auth required)

### Vehicles (todos requieren auth)
- GET `/api/vehicles` - Listar (paginado, con filtros)
- GET `/api/vehicles/:id` - Obtener uno
- POST `/api/vehicles` - Crear
- PUT `/api/vehicles/:id` - Actualizar
- PATCH `/api/vehicles/:id/status` - Cambiar estado
- DELETE `/api/vehicles/:id` - Eliminar

### Query params para GET /api/vehicles
- `page`, `limit` - paginación
- `brand`, `status`, `year` - filtros
- `search` - buscar en marca/modelo

## Credenciales de prueba

Despues de correr el seed:

```
Email: admin@ridery.com
Password: Admin123!
```

## Estructura

```
frontend/src/
  modules/
    auth/       # login, register
    vehicles/   # CRUD vehiculos
  shared/       # layouts, utils, plugins

backend/src/
  config/       # db, jwt, cors
  controllers/  # request handlers
  services/     # business logic
  models/       # mongoose schemas
  middlewares/  # auth, validation, errors
  routes/       # endpoints
  validators/   # joi schemas
```

## Autor

Carlos Rodriguez
