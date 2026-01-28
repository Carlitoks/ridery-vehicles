# Contributing

## Stack

- Frontend: Vue 3 + Vuetify 3 + Pinia + Vue Router + Axios
- Backend: Node.js + Express + Mongoose + JWT
- DB: MongoDB

## Project Structure

### Frontend
```
src/
  modules/         # feature modules (auth, etc)
    [module]/
      pages/       # page components
      components/  # module-specific components
      stores/      # pinia stores
      services/    # api calls
  shared/          # shared resources
    components/    # reusable components
    layouts/       # app layouts
    plugins/       # vue plugins
    utils/         # helpers
  router/          # route definitions
```

### Backend
```
src/
  config/          # app configuration
  controllers/     # request handlers
  services/        # business logic
  models/          # mongoose schemas
  middlewares/     # express middlewares
  validators/      # input validation (joi)
  routes/          # api routes
  utils/           # helpers
```

## Conventions

### Frontend
- Use `<script setup>` syntax
- Composables prefixed with `use`
- PascalCase for components
- Pinia for state management

### Backend
- Controller handles HTTP request/response
- Service handles business logic
- Consistent response format: `{ success, message, data, errors }`
- Validate all inputs with Joi

### General
- ES6+ syntax (const/let, arrow functions)
- async/await for async operations
- Descriptive variable names in English
- Comments in Spanish or English

## Commands

```bash
# development
cd backend && pnpm dev
cd frontend && pnpm dev

# seed database
cd backend && pnpm seed

# build
cd frontend && pnpm build
```

## API Response Format

```json
{
  "success": true,
  "message": "Operation completed",
  "data": {},
  "errors": []
}
```

## Git

- Descriptive commit messages
- One feature per commit
- Test before pushing
