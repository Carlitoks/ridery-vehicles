import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/modules/auth/stores/auth.store'

// Auth pages
import LoginPage from '@/modules/auth/pages/LoginPage.vue'
import RegisterPage from '@/modules/auth/pages/RegisterPage.vue'

// Vehicle pages
import VehiclesPage from '@/modules/vehicles/pages/VehiclesPage.vue'
import VehicleFormPage from '@/modules/vehicles/pages/VehicleFormPage.vue'

const routes = [
  // Auth routes (public)
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: { layout: 'auth', guest: true }
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterPage,
    meta: { layout: 'auth', guest: true }
  },

  // Vehicle routes (protected)
  {
    path: '/',
    redirect: '/vehicles'
  },
  {
    path: '/vehicles',
    name: 'vehicles',
    component: VehiclesPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/vehicles/new',
    name: 'vehicle-new',
    component: VehicleFormPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/vehicles/:id/edit',
    name: 'vehicle-edit',
    component: VehicleFormPage,
    meta: { requiresAuth: true }
  },

  // Catch all - redirect to vehicles
  {
    path: '/:pathMatch(.*)*',
    redirect: '/vehicles'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Check if route requires authentication
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Redirect to login
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }
  
  // Check if route is for guests only (login/register)
  if (to.meta.guest && authStore.isAuthenticated) {
    // Redirect to vehicles
    return next({ name: 'vehicles' })
  }
  
  next()
})

export default router
