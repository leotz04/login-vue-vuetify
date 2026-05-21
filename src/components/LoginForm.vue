<template>
  <v-container class="min-h-screen d-flex align-center justify-center" fluid>
    <v-row justify="center" align="center" class="w-100">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12 rounded-lg overflow-hidden">
          <!-- Header con gradiente -->
          <v-sheet class="bg-gradient pa-8 text-center" color="primary">
            <v-icon size="64" color="white" class="mb-4">mdi-lock</v-icon>
            <h1 class="text-h4 text-white font-weight-bold mb-2">Inicia Sesión</h1>
            <p class="text-white opacity-70">Accede a tu cuenta</p>
          </v-sheet>

          <!-- Formulario -->
          <v-card-text class="pa-8">
            <!-- Mostrar error si existe -->
            <v-alert
              v-if="error"
              type="error"
              closable
              class="mb-6"
              @click:close="error = ''"
            >
              {{ parseError(error) }}
            </v-alert>

            <v-form @submit.prevent="handleLogin" ref="form">
              <!-- Email -->
              <v-text-field
                v-model="email"
                label="Correo Electrónico"
                type="email"
                variant="outlined"
                prepend-inner-icon="mdi-email"
                class="mb-6"
                :rules="emailRules"
                required
              />

              <!-- Contraseña -->
              <v-text-field
                v-model="password"
                label="Contraseña"
                :type="showPassword ? 'text' : 'password'"
                variant="outlined"
                prepend-inner-icon="mdi-lock"
                :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                @click:append-inner="showPassword = !showPassword"
                class="mb-6"
                :rules="passwordRules"
                required
              />

              <!-- Botón de Login -->
              <v-btn
                type="submit"
                color="primary"
                size="large"
                class="w-100 mb-4 text-capitalize font-weight-bold"
                :loading="loading"
                rounded
              >
                Inicia Sesión
              </v-btn>
            </v-form>

            <!-- Link a registro -->
            <div class="text-center">
              <p class="text-body2 mb-0">
                ¿No tienes cuenta?
                <router-link to="/register" class="text-primary font-weight-bold text-decoration-none">
                  Regístrate aquí
                </router-link>
              </p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')
const loading = ref(false)

const emailRules = [
  (v: string) => !!v || 'El correo es requerido',
  (v: string) => /.+@.+\..+/.test(v) || 'Correo no válido'
]

const passwordRules = [
  (v: string) => !!v || 'La contraseña es requerida',
  (v: string) => v.length >= 6 || 'La contraseña debe tener al menos 6 caracteres'
]

const handleLogin = async () => {
  try {
    loading.value = true
    await authStore.login(email.value, password.value)
    router.push('/')
  } catch (err: any) {
    error.value = err.message || 'Error al iniciar sesión'
  } finally {
    loading.value = false
  }
}

const parseError = (errorMsg: string): string => {
  if (errorMsg.includes('user-not-found')) {
    return 'Usuario no encontrado'
  } else if (errorMsg.includes('wrong-password')) {
    return 'Contraseña incorrecta'
  } else if (errorMsg.includes('invalid-email')) {
    return 'Correo inválido'
  }
  return errorMsg
}
</script>

<style scoped>
.bg-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.min-h-screen {
  min-height: 100vh;
}
</style>
