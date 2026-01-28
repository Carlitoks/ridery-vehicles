<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useVehiclesStore } from '../stores/vehicles.store'

const router = useRouter()
const store = useVehiclesStore()

// Filters
const filters = ref({
  search: '',
  brand: null,
  status: null,
  year: null,
  sort: '-createdAt'
})

// Pagination
const pageSize = ref(10)
const pageSizeOptions = [10, 20, 50]

// Dialog for status change
const statusDialog = ref(false)
const selectedVehicle = ref(null)
const newStatus = ref('')

// Delete dialog
const deleteDialog = ref(false)
const vehicleToDelete = ref(null)

// Snackbar
const snackbar = ref({
  show: false,
  message: '',
  color: 'success'
})

// Sort options
const sortOptions = [
  { title: 'Más recientes', value: '-createdAt' },
  { title: 'Más antiguos', value: 'createdAt' },
  { title: 'Marca A-Z', value: 'brand' },
  { title: 'Marca Z-A', value: '-brand' },
  { title: 'Año (mayor)', value: '-year' },
  { title: 'Año (menor)', value: 'year' }
]

// Status colors (semantic tokens from vuetify theme)
const statusColors = {
  disponible: 'status-disponible',
  en_mantenimiento: 'status-mantenimiento',
  en_servicio: 'status-servicio'
}

const statusLabels = {
  disponible: 'Disponible',
  en_mantenimiento: 'En Mantenimiento',
  en_servicio: 'En Servicio'
}

// Year options (2000 to current + 1)
const yearOptions = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let y = currentYear + 1; y >= 2000; y--) {
    years.push(y)
  }
  return years
})

// Computed
const loading = computed(() => store.loading)
const vehicles = computed(() => store.vehicles)
const pagination = computed(() => store.pagination)
const options = computed(() => store.options)

// Load data
onMounted(async () => {
  await Promise.all([
    store.fetchOptions(),
    loadVehicles()
  ])
})

// Watch for filter changes
watch(filters, () => {
  store.setPage(1)
  loadVehicles()
}, { deep: true })

// Watch page size change
watch(pageSize, (newSize) => {
  store.setLimit(newSize)
  loadVehicles()
})

const loadVehicles = async () => {
  const params = { sort: filters.value.sort }
  if (filters.value.search) params.search = filters.value.search
  if (filters.value.brand) params.brand = filters.value.brand
  if (filters.value.status) params.status = filters.value.status
  if (filters.value.year) params.year = filters.value.year

  await store.fetchVehicles(params)
}

const handlePageChange = (page) => {
  store.setPage(page)
  loadVehicles()
}

const openStatusDialog = (vehicle) => {
  selectedVehicle.value = vehicle
  newStatus.value = vehicle.status
  statusDialog.value = true
}

const confirmStatusChange = async () => {
  try {
    await store.updateStatus(selectedVehicle.value._id, newStatus.value)
    showSnackbar('Estado actualizado correctamente', 'success')
    statusDialog.value = false
  } catch (e) {
    showSnackbar('Error al actualizar estado', 'error')
  }
}

const openDeleteDialog = (vehicle) => {
  vehicleToDelete.value = vehicle
  deleteDialog.value = true
}

const confirmDelete = async () => {
  try {
    await store.deleteVehicle(vehicleToDelete.value._id)
    showSnackbar('Vehículo eliminado correctamente', 'success')
    deleteDialog.value = false
    loadVehicles()
  } catch (e) {
    showSnackbar('Error al eliminar vehículo', 'error')
  }
}

const editVehicle = (vehicle) => {
  router.push(`/vehicles/${vehicle._id}/edit`)
}

const showSnackbar = (message, color = 'success') => {
  snackbar.value = { show: true, message, color }
}

const clearFilters = () => {
  filters.value = { search: '', brand: null, status: null, year: null, sort: '-createdAt' }
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="d-flex flex-column flex-sm-row justify-space-between align-start align-sm-center mb-4 ga-2">
      <h1 class="text-h5 text-sm-h4">Vehículos</h1>
      <v-btn color="primary" to="/vehicles/new" :block="$vuetify.display.xs">
        <v-icon start>mdi-plus</v-icon>
        Nuevo Vehículo
      </v-btn>
    </div>

    <!-- Filters -->
    <v-card class="mb-4">
      <v-card-text class="pb-2">
        <v-row dense>
          <v-col cols="12" sm="6" md="3">
            <v-text-field
              v-model="filters.search"
              label="Buscar marca/modelo"
              prepend-inner-icon="mdi-magnify"
              clearable
              hide-details
              density="compact"
            />
          </v-col>
          <v-col cols="6" sm="6" md="2">
            <v-select
              v-model="filters.brand"
              :items="options.brands"
              label="Marca"
              clearable
              hide-details
              density="compact"
            />
          </v-col>
          <v-col cols="6" sm="6" md="2">
            <v-select
              v-model="filters.year"
              :items="yearOptions"
              label="Año"
              clearable
              hide-details
              density="compact"
            />
          </v-col>
          <v-col cols="6" sm="6" md="2">
            <v-select
              v-model="filters.status"
              :items="['disponible', 'en_mantenimiento', 'en_servicio']"
              :item-title="(item) => statusLabels[item]"
              :item-value="(item) => item"
              label="Estado"
              clearable
              hide-details
              density="compact"
            />
          </v-col>
          <v-col cols="6" sm="6" md="2">
            <v-select
              v-model="filters.sort"
              :items="sortOptions"
              label="Ordenar"
              hide-details
              density="compact"
            />
          </v-col>
          <v-col cols="12" md="1" class="d-flex align-center">
            <v-btn variant="text" size="small" @click="clearFilters" block>
              <v-icon start>mdi-filter-off</v-icon>
              <span class="d-none d-md-inline">Limpiar</span>
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Loading -->
    <v-progress-linear v-if="loading" indeterminate color="primary" class="mb-4" />

    <!-- Empty state -->
    <v-card v-if="!loading && vehicles.length === 0" class="text-center pa-6 pa-sm-8">
      <v-icon size="48" color="grey-lighten-1">mdi-car-off</v-icon>
      <h3 class="text-h6 mt-4">No hay vehículos</h3>
      <p class="text-medium-emphasis text-body-2">Comienza agregando un nuevo vehículo</p>
      <v-btn color="primary" to="/vehicles/new" class="mt-4" size="small">
        <v-icon start>mdi-plus</v-icon>
        Agregar Vehículo
      </v-btn>
    </v-card>

    <!-- Vehicles list -->
    <v-row v-else dense>
      <v-col
        v-for="vehicle in vehicles"
        :key="vehicle._id"
        cols="12"
        sm="6"
        lg="4"
      >
        <v-card class="card--interactive">
          <v-card-title class="d-flex flex-wrap justify-space-between align-center ga-2 pb-1">
            <span class="text-body-1 text-sm-h6 font-weight-medium">
              {{ vehicle.brand }} {{ vehicle.model }}
            </span>
            <v-chip :color="statusColors[vehicle.status]" size="x-small" variant="flat">
              {{ statusLabels[vehicle.status] }}
            </v-chip>
          </v-card-title>

          <v-card-text class="py-2">
            <div class="text-body-2">
              <v-icon size="small" class="mr-1">mdi-calendar</v-icon>
              Año: {{ vehicle.year }}
            </div>
            <div class="text-caption text-medium-emphasis mt-1">
              Creado: {{ formatDate(vehicle.createdAt) }} por {{ vehicle.createdBy?.name || 'N/A' }}
            </div>
          </v-card-text>

          <v-card-actions class="pt-0">
            <v-btn
              variant="text"
              color="primary"
              size="small"
              @click="openStatusDialog(vehicle)"
            >
              <v-icon start size="small">mdi-swap-horizontal</v-icon>
              Estado
            </v-btn>
            <v-spacer />
            <v-btn
              icon="mdi-pencil"
              variant="text"
              size="small"
              @click="editVehicle(vehicle)"
            />
            <v-btn
              icon="mdi-delete"
              variant="text"
              size="small"
              color="error"
              @click="openDeleteDialog(vehicle)"
            />
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Pagination -->
    <div v-if="pagination.total > 0" class="d-flex flex-column flex-sm-row justify-space-between align-center mt-4 ga-3">
      <div class="d-flex align-center ga-2">
        <span class="text-body-2 text-medium-emphasis">Mostrar:</span>
        <v-select
          v-model="pageSize"
          :items="pageSizeOptions"
          density="compact"
          hide-details
          style="max-width: 80px"
        />
        <span class="text-body-2 text-medium-emphasis">
          de {{ pagination.total }} vehículos
        </span>
      </div>

      <v-pagination
        v-if="pagination.pages > 1"
        :model-value="pagination.page"
        :length="pagination.pages"
        :total-visible="$vuetify.display.xs ? 3 : 5"
        density="compact"
        @update:model-value="handlePageChange"
      />
    </div>

    <!-- Status change dialog -->
    <v-dialog v-model="statusDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">Cambiar Estado</v-card-title>
        <v-card-text>
          <p class="mb-4 text-body-2">
            {{ selectedVehicle?.brand }} {{ selectedVehicle?.model }}
          </p>
          <v-select
            v-model="newStatus"
            :items="['disponible', 'en_mantenimiento', 'en_servicio']"
            :item-title="(item) => statusLabels[item]"
            :item-value="(item) => item"
            label="Nuevo Estado"
            density="compact"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" size="small" @click="statusDialog = false">Cancelar</v-btn>
          <v-btn color="primary" size="small" @click="confirmStatusChange">Guardar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete confirmation dialog -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card>
        <v-card-title class="text-h6">Eliminar Vehículo</v-card-title>
        <v-card-text class="text-body-2">
          ¿Está seguro que desea eliminar el vehículo
          <strong>{{ vehicleToDelete?.brand }} {{ vehicleToDelete?.model }}</strong>?
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" size="small" @click="deleteDialog = false">Cancelar</v-btn>
          <v-btn color="error" size="small" @click="confirmDelete">Eliminar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" :timeout="3000">
      {{ snackbar.message }}
    </v-snackbar>
  </div>
</template>

<style scoped>
.card--interactive {
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}
.card--interactive:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}
</style>
