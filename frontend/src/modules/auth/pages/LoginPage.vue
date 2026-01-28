<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = reactive({
  email: '',
  password: ''
})

const loading = ref(false)
const showPassword = ref(false)
const error = ref(null)

const rules = {
  email: [
    v => !!v || 'El correo es requerido',
    v => /.+@.+\..+/.test(v) || 'Correo electrónico inválido'
  ],
  password: [
    v => !!v || 'La contraseña es requerida'
  ]
}

const handleSubmit = async () => {
  loading.value = true
  error.value = null

  try {
    await authStore.login({
      email: form.email,
      password: form.password
    })
    
    // Redirect to intended page or vehicles
    const redirect = route.query.redirect || '/vehicles'
    router.push(redirect)
  } catch (e) {
    error.value = e.response?.data?.message || 'Error al iniciar sesión'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-card class="pa-4">
    <v-card-title class="text-h5 text-center pb-0">
      Iniciar Sesión
    </v-card-title>
    
    <v-card-text>
      <v-alert
        v-if="error"
        type="error"
        variant="tonal"
        closable
        class="mb-4"
        @click:close="error = null"
      >
        {{ error }}
      </v-alert>

      <v-form @submit.prevent="handleSubmit">
        <v-text-field
          v-model="form.email"
          label="Correo Electrónico"
          type="email"
          prepend-inner-icon="mdi-email"
          :rules="rules.email"
          autocomplete="email"
          class="mb-2"
        />

        <v-text-field
          v-model="form.password"
          label="Contraseña"
          :type="showPassword ? 'text' : 'password'"
          prepend-inner-icon="mdi-lock"
          :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
          :rules="rules.password"
          autocomplete="current-password"
          class="mb-4"
          @click:append-inner="showPassword = !showPassword"
        />

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :loading="loading"
        >
          Iniciar Sesión
        </v-btn>
      </v-form>

      <div class="text-center mt-4">
        <span class="text-medium-emphasis">¿No tienes cuenta?</span>
        <router-link to="/register" class="text-primary ml-1">
          Regístrate
        </router-link>
      </div>
    </v-card-text>
  </v-card>
</template>
