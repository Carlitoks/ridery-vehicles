<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTheme, useDisplay } from 'vuetify'
import { useAuthStore } from '@/modules/auth/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()
const theme = useTheme()
const { mobile } = useDisplay()

const drawer = ref(true)
const rail = ref(false)

const user = computed(() => authStore.user)
const isDark = computed(() => theme.global.current.value.dark)

const menuItems = [
  { title: 'Vehículos', icon: 'mdi-car', to: '/vehicles' },
  { title: 'Nuevo Vehículo', icon: 'mdi-car-plus', to: '/vehicles/new' }
]

const toggleTheme = () => {
  const newTheme = isDark.value ? 'light' : 'dark'
  theme.global.name.value = newTheme
  localStorage.setItem('theme', newTheme)
}

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<template>
  <div>
    <!-- App Bar -->
    <v-app-bar color="primary" :prominent="!mobile">
      <v-app-bar-nav-icon
        variant="text"
        @click.stop="mobile ? drawer = !drawer : rail = !rail"
      />

      <v-app-bar-title>
        <v-icon class="mr-2" :size="mobile ? 'small' : 'default'">mdi-car-multiple</v-icon>
        <span>Ridery</span>
      </v-app-bar-title>

      <v-spacer />

      <!-- Theme Toggle -->
      <v-btn
        icon
        variant="text"
        size="small"
        @click="toggleTheme"
      >
        <v-icon>{{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}</v-icon>
      </v-btn>

      <!-- User Menu -->
      <v-menu>
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props" variant="text" :size="mobile ? 'small' : 'default'">
            <v-icon>mdi-account-circle</v-icon>
            <span class="d-none d-sm-inline ml-2">{{ user?.name }}</span>
            <v-icon class="d-none d-sm-inline">mdi-chevron-down</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item>
            <v-list-item-title>{{ user?.email }}</v-list-item-title>
          </v-list-item>
          <v-divider />
          <v-list-item @click="handleLogout">
            <template v-slot:prepend>
              <v-icon>mdi-logout</v-icon>
            </template>
            <v-list-item-title>Cerrar Sesión</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Navigation Drawer -->
    <v-navigation-drawer
      v-model="drawer"
      :rail="!mobile && rail"
      :temporary="mobile"
      :permanent="!mobile"
    >
      <v-list nav>
        <v-list-item
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="item.title"
          rounded="lg"
          class="mb-1"
          @click="mobile ? drawer = false : null"
        />
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <v-container fluid class="pa-3 pa-sm-4 pa-md-6">
        <slot />
      </v-container>
    </v-main>
  </div>
</template>
