/**
 * router/index.ts
 *
 * Rutas con autenticación
 */

// Composables
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Páginas
import LoginPage from '@/pages/login.vue'
import RegisterPage from '@/pages/register.vue'
import DashboardPage from '@/pages/dashboard.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'dashboard',
    component: DashboardPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Guard de rutas para proteger rutas que requieren autenticación
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  // Si la ruta requiere autenticación pero el usuario no está autenticado
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    // Si el usuario está verificándose, espera a que termine
    if (!authStore.user && typeof authStore.user === 'undefined') {
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    
    if (!authStore.isAuthenticated) {
      next('/login')
      return
    }
  }
  
  // Si el usuario está autenticado e intenta ir a login/register, lo redirecciona al dashboard
  if (authStore.isAuthenticated && (to.path === '/login' || to.path === '/register')) {
    next('/')
    return
  }
  
  next()
})

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.('Failed to fetch dynamically imported module')) {
    if (localStorage.getItem('vuetify:dynamic-reload')) {
      console.error('Dynamic import error, reloading page did not fix it', err)
    } else {
      console.log('Reloading page to fix dynamic import error')
      localStorage.setItem('vuetify:dynamic-reload', 'true')
      location.assign(to.fullPath)
    }
  } else {
    console.error(err)
  }
})

router.isReady().then(() => {
  localStorage.removeItem('vuetify:dynamic-reload')
})

export default router
