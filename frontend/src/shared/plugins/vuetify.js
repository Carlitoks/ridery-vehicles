import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const light = {
  dark: false,
  colors: {
    background: '#F2F4F7',
    surface: '#FFFFFF',
    primary: '#1976D2',
    'primary-darken-1': '#1565C0',
    secondary: '#424242',
    'secondary-darken-1': '#212121',
    error: '#D32F2F',
    info: '#1976D2',
    success: '#388E3C',
    warning: '#F57C00',
    'status-disponible': '#4CAF50',
    'status-mantenimiento': '#FF9800',
    'status-servicio': '#2196F3'
  }
}

const dark = {
  dark: true,
  colors: {
    background: '#121212',
    surface: '#1E1E1E',
    primary: '#2196F3',
    'primary-darken-1': '#1976D2',
    secondary: '#B0BEC5',
    'secondary-darken-1': '#90A4AE',
    error: '#EF5350',
    info: '#29B6F6',
    success: '#66BB6A',
    warning: '#FFA726',
    'status-disponible': '#66BB6A',
    'status-mantenimiento': '#FFA726',
    'status-servicio': '#42A5F5'
  }
}

// get saved theme or default to light
const savedTheme = localStorage.getItem('theme') || 'light'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: savedTheme,
    themes: {
      light,
      dark
    }
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
      fontWeight: '500'
    },
    VCard: {
      rounded: 'lg',
      elevation: 1
    },
    VTextField: {
      variant: 'outlined',
      density: 'compact',
      hideDetails: 'auto'
    },
    VSelect: {
      variant: 'outlined',
      density: 'compact',
      hideDetails: 'auto'
    },
    VCombobox: {
      variant: 'outlined',
      density: 'compact',
      hideDetails: 'auto'
    }
  }
})
