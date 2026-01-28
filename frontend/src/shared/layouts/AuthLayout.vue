<script setup>
// AuthLayout - used for login and register pages
</script>

<template>
  <v-main class="auth-layout">
    <v-container fluid class="fill-height">
      <v-row align="center" justify="center">
        <v-col cols="12" sm="8" md="6" lg="4" xl="3">
          <!-- Logo -->
          <div class="text-center mb-6">
            <v-icon size="64" color="primary">mdi-car-multiple</v-icon>
            <h1 class="text-h4 font-weight-bold text-primary mt-2">Ridery</h1>
            <p class="text-subtitle-1 text-medium-emphasis">Gestión de Vehículos</p>
          </div>
          
          <!-- Content slot -->
          <slot />
        </v-col>
      </v-row>
    </v-container>
  </v-main>
</template>

<style scoped>
.auth-layout {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}
</style>
