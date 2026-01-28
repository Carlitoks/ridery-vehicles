# CLAUDE.md - Ridery Vehicles

## Stack

- Frontend: Vue 3 + Vuetify 3 + Pinia + Vue Router + Axios
- Backend: Node.js + Express + Mongoose + JWT
- DB: MongoDB

## Estructura

Frontend usa screaming architecture con modulos (auth, vehicles) y shared para componentes comunes.

Backend usa clean architecture: routes -> controllers -> services -> models

## Comandos

```bash
# dev
cd backend && pnpm dev
cd frontend && pnpm dev

# seed
cd backend && pnpm seed
```

## Convenciones

- Vue: usar `<script setup>`, composables con prefijo `use`
- Backend: controller maneja HTTP, service maneja logica
- Respuestas: `{ success, message, data, errors }`
- Passwords: bcrypt 10 rounds
- JWT: 24h expiration

## Modelos

**User:** name, email, password (hashed)

**Vehicle:** brand (enum), model, year (2000-actual+1), status (disponible/en_mantenimiento/en_servicio), createdBy, updatedBy

## API

Auth:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me (protected)

Vehicles (all protected):
- GET /api/vehicles (paginated, filterable)
- GET /api/vehicles/:id
- POST /api/vehicles
- PUT /api/vehicles/:id
- PATCH /api/vehicles/:id/status
- DELETE /api/vehicles/:id
