<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AuthLayout from '@/shared/layouts/AuthLayout.vue'
import AdminLayout from '@/shared/layouts/AdminLayout.vue'

const route = useRoute()

const layout = computed(() => {
  const layoutName = route.meta.layout || 'admin'
  return layoutName === 'auth' ? AuthLayout : AdminLayout
})
</script>

<template>
  <v-app>
    <component :is="layout">
      <router-view />
    </component>
  </v-app>
</template>

<style>
html {
  overflow-y: auto !important;
}
</style>
