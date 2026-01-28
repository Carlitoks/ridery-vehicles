<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const loading = ref(false)
const showPassword = ref(false)
const error = ref(null)

const rules = {
  name: [
    v => !!v || 'El nombre es requerido',
    v => v.length >= 2 || 'El nombre debe tener al menos 2 caracteres'
  ],
  email: [
    v => !!v || 'El correo es requerido',
    v => /.+@.+\..+/.test(v) || 'Correo electrónico inválido'
  ],
  password: [
    v => !!v || 'La contraseña es requerida',
    v => v.length >= 8 || 'La contraseña debe tener al menos 8 caracteres'
  ],
  confirmPassword: [
    v => !!v || 'Confirme la contraseña',
    v => v === form.password || 'Las contraseñas no coinciden'
  ]
}

const handleSubmit = async () => {
  if (form.password !== form.confirmPassword) {
    error.value = 'Las contraseñas no coinciden'
    return
  }

  loading.value = true
  error.value = null

  try {
    await authStore.register({
      name: form.name,
      email: form.email,
      password: form.password
    })
    
    router.push('/vehicles')
  } catch (e) {
    error.value = e.response?.data?.message || 'Error al registrar usuario'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-card class="pa-4">
    <v-card-title class="text-h5 text-center pb-0">
      Crear Cuenta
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
          v-model="form.name"
          label="Nombre Completo"
          prepend-inner-icon="mdi-account"
          :rules="rules.name"
          autocomplete="name"
          class="mb-2"
        />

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
          autocomplete="new-password"
          class="mb-2"
          @click:append-inner="showPassword = !showPassword"
        />

        <v-text-field
          v-model="form.confirmPassword"
          label="Confirmar Contraseña"
          :type="showPassword ? 'text' : 'password'"
          prepend-inner-icon="mdi-lock-check"
          :rules="rules.confirmPassword"
          autocomplete="new-password"
          class="mb-4"
        />

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :loading="loading"
        >
          Registrarse
        </v-btn>
      </v-form>

      <div class="text-center mt-4">
        <span class="text-medium-emphasis">¿Ya tienes cuenta?</span>
        <router-link to="/login" class="text-primary ml-1">
          Inicia Sesión
        </router-link>
      </div>
    </v-card-text>
  </v-card>
</template>
