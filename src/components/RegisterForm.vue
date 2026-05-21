<template>
  <v-container class="min-h-screen d-flex align-center justify-center" fluid>
    <v-row justify="center" align="center" class="w-100">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12 rounded-lg overflow-hidden">
          <!-- Header con gradiente -->
          <v-sheet class="bg-gradient pa-8 text-center" color="primary">
            <v-icon size="64" color="white" class="mb-4">mdi-account-plus</v-icon>
            <h1 class="text-h4 text-white font-weight-bold mb-2">Crear Cuenta</h1>
            <p class="text-white opacity-70">Únete a nosotros hoy</p>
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

            <v-form @submit.prevent="handleRegister" ref="form">
              <!-- Nombre Completo -->
              <v-text-field
                v-model="fullName"
                label="Nombre Completo"
                type="text"
                variant="outlined"
                prepend-inner-icon="mdi-account"
                class="mb-6"
                :rules="nameRules"
                required
              />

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

              <!-- Confirmar Contraseña -->
              <v-text-field
                v-model="confirmPassword"
                label="Confirmar Contraseña"
                :type="showConfirmPassword ? 'text' : 'password'"
                variant="outlined"
                prepend-inner-icon="mdi-lock-check"
                :append-inner-icon="showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'"
                @click:append-inner="showConfirmPassword = !showConfirmPassword"
                class="mb-6"
                :rules="confirmPasswordRules"
                required
              />

              <!-- Botón de Registro -->
              <v-btn
                type="submit"
                color="primary"
                size="large"
                class="w-100 mb-4 text-capitalize font-weight-bold"
                :loading="loading"
                rounded
              >
                Crear Cuenta
              </v-btn>
            </v-form>

            <!-- Link a login -->
            <div class="text-center">
              <p class="text-body2 mb-0">
                ¿Ya tienes cuenta?
                <router-link to="/login" class="text-primary font-weight-bold text-decoration-none">
                  Inicia sesión aquí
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

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const error = ref('')
const loading = ref(false)

const nameRules = [
  (v: string) => !!v || 'El nombre es requerido',
  (v: string) => v.length >= 3 || 'El nombre debe tener al menos 3 caracteres'
]

const emailRules = [
  (v: string) => !!v || 'El correo es requerido',
  (v: string) => /.+@.+\..+/.test(v) || 'Correo no válido'
]

const passwordRules = [
  (v: string) => !!v || 'La contraseña es requerida',
  (v: string) => v.length >= 6 || 'La contraseña debe tener al menos 6 caracteres'
]

const confirmPasswordRules = [
  (v: string) => !!v || 'Debes confirmar la contraseña',
  (v: string) => v === password.value || 'Las contraseñas no coinciden'
]

const handleRegister = async () => {
  try {
    loading.value = true
    await authStore.register(email.value, password.value, fullName.value)
    router.push('/')
  } catch (err: any) {
    error.value = err.message || 'Error al registrar'
  } finally {
    loading.value = false
  }
}

const parseError = (errorMsg: string): string => {
  if (errorMsg.includes('email-already-in-use')) {
    return 'Este correo ya está registrado'
  } else if (errorMsg.includes('weak-password')) {
    return 'La contraseña es muy débil'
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
