/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Auth
import { useAuthStore } from '@/stores/auth'

// Styles
import 'unfonts.css'

const app = createApp(App)

registerPlugins(app)

// Inicializar autenticación antes de montar la app
const authStore = useAuthStore()
authStore.initAuth().then(() => {
  app.mount('#app')
})
