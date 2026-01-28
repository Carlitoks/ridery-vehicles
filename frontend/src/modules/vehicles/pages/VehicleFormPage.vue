<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useVehiclesStore } from '../stores/vehicles.store'

const router = useRouter()
const route = useRoute()
const store = useVehiclesStore()

const isEdit = computed(() => !!route.params.id)
const title = computed(() => isEdit.value ? 'Editar Vehículo' : 'Nuevo Vehículo')

const form = reactive({
  brand: null,
  model: '',
  year: new Date().getFullYear(),
  status: 'disponible'
})

const loading = ref(false)
const error = ref(null)
const formRef = ref(null)

// Status options
const statusOptions = [
  { title: 'Disponible', value: 'disponible' },
  { title: 'En Mantenimiento', value: 'en_mantenimiento' },
  { title: 'En Servicio', value: 'en_servicio' }
]

// Generate year options (2000 to current year + 1)
const yearOptions = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let year = currentYear + 1; year >= 2000; year--) {
    years.push(year)
  }
  return years
})

const options = computed(() => store.options)

// Validation rules
const rules = {
  brand: [v => !!v || 'La marca es requerida'],
  model: [
    v => !!v || 'El modelo es requerido',
    v => v.length <= 50 || 'Máximo 50 caracteres'
  ],
  year: [v => !!v || 'El año es requerido'],
  status: [v => !!v || 'El estado es requerido']
}

// Model options based on brand
const modelOptions = computed(() => {
  const models = {
    'Toyota': ['Corolla', 'Camry', 'RAV4', 'Highlander', 'Prius'],
    'Honda': ['Civic', 'Accord', 'CR-V', 'Pilot', 'HR-V'],
    'Ford': ['Focus', 'Fusion', 'Escape', 'Explorer', 'F-150'],
    'Chevrolet': ['Cruze', 'Malibu', 'Equinox', 'Traverse', 'Silverado'],
    'Nissan': ['Sentra', 'Altima', 'Rogue', 'Pathfinder', 'Maxima'],
    'Hyundai': ['Elantra', 'Sonata', 'Tucson', 'Santa Fe', 'Kona'],
    'Kia': ['Forte', 'Optima', 'Sportage', 'Sorento', 'Seltos'],
    'Mazda': ['Mazda3', 'Mazda6', 'CX-5', 'CX-9', 'MX-5'],
    'Volkswagen': ['Jetta', 'Passat', 'Tiguan', 'Atlas', 'Golf'],
    'BMW': ['320i', '330i', 'X3', 'X5', '520i']
  }
  return form.brand ? models[form.brand] || [] : []
})

onMounted(async () => {
  await store.fetchOptions()

  if (isEdit.value) {
    await loadVehicle()
  }
})

const loadVehicle = async () => {
  loading.value = true
  try {
    await store.fetchVehicle(route.params.id)
    const vehicle = store.currentVehicle
    if (vehicle) {
      form.brand = vehicle.brand
      form.model = vehicle.model
      form.year = vehicle.year
      form.status = vehicle.status
    }
  } catch (e) {
    error.value = 'Error al cargar el vehículo'
    router.push('/vehicles')
  } finally {
    loading.value = false
  }
}

const handleSubmit = async () => {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  loading.value = true
  error.value = null

  try {
    if (isEdit.value) {
      await store.updateVehicle(route.params.id, form)
    } else {
      await store.createVehicle(form)
    }
    router.push('/vehicles')
  } catch (e) {
    error.value = e.response?.data?.message || 'Error al guardar'
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  router.push('/vehicles')
}

// Reset model when brand changes
const handleBrandChange = () => {
  if (!modelOptions.value.includes(form.model)) {
    form.model = ''
  }
}
</script>

<template>
  <div>
    <v-btn
      variant="text"
      size="small"
      class="mb-4"
      @click="handleCancel"
    >
      <v-icon start>mdi-arrow-left</v-icon>
      Volver
    </v-btn>

    <v-card class="mx-auto" max-width="600">
      <v-card-title class="text-h6 text-sm-h5">
        {{ title }}
      </v-card-title>

      <v-card-text>
        <v-alert
          v-if="error"
          type="error"
          variant="tonal"
          closable
          class="mb-4"
          density="compact"
          @click:close="error = null"
        >
          {{ error }}
        </v-alert>

        <v-form ref="formRef" @submit.prevent="handleSubmit">
          <v-select
            v-model="form.brand"
            :items="options.brands"
            :rules="rules.brand"
            label="Marca"
            prepend-inner-icon="mdi-car"
            density="compact"
            class="mb-3"
            @update:model-value="handleBrandChange"
          />

          <v-combobox
            v-model="form.model"
            :items="modelOptions"
            :rules="rules.model"
            label="Modelo"
            prepend-inner-icon="mdi-car-side"
            density="compact"
            class="mb-3"
            :hint="form.brand ? 'Seleccione o escriba' : 'Seleccione marca primero'"
            persistent-hint
          />

          <v-row dense>
            <v-col cols="6">
              <v-select
                v-model="form.year"
                :items="yearOptions"
                :rules="rules.year"
                label="Año"
                prepend-inner-icon="mdi-calendar"
                density="compact"
              />
            </v-col>
            <v-col cols="6">
              <v-select
                v-model="form.status"
                :items="statusOptions"
                :rules="rules.status"
                label="Estado"
                prepend-inner-icon="mdi-tag"
                density="compact"
              />
            </v-col>
          </v-row>

          <div class="d-flex flex-column-reverse flex-sm-row gap-2 mt-4">
            <v-btn
              variant="text"
              :block="$vuetify.display.xs"
              @click="handleCancel"
            >
              Cancelar
            </v-btn>
            <v-spacer class="d-none d-sm-block" />
            <v-btn
              type="submit"
              color="primary"
              :loading="loading"
              :block="$vuetify.display.xs"
            >
              <v-icon start>mdi-content-save</v-icon>
              {{ isEdit ? 'Actualizar' : 'Crear' }}
            </v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </div>
</template>
