<template>
  <v-container class="min-h-screen pa-0" fluid>
    <!-- Header -->
    <v-app-bar color="primary" density="compact" class="elevation-8">
      <v-app-bar-title class="font-weight-bold">
        Mi Aplicación
      </v-app-bar-title>
      <v-spacer />
      
      <!-- Menu de usuario -->
      <v-menu>
        <template v-slot:activator="{ props }">
          <v-btn
            icon="mdi-account-circle"
            v-bind="props"
            size="large"
            class="text-white"
          />
        </template>
        <v-list>
          <v-list-item title="Perfil" prepend-icon="mdi-account" />
          <v-list-item title="Configuración" prepend-icon="mdi-cog" />
          <v-divider />
          <v-list-item
            title="Cerrar Sesión"
            prepend-icon="mdi-logout"
            @click="handleLogout"
          />
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Contenido principal -->
    <v-row class="ma-0 pa-6 align-center justify-center">
      <!-- Tarjeta de bienvenida -->
      <v-col cols="12" md="10" lg="8">
        <v-card class="elevation-8 rounded-lg overflow-hidden">
          <!-- Encabezado con gradiente -->
          <v-sheet class="bg-gradient pa-8" color="primary">
            <div class="d-flex align-center mb-4">
              <v-avatar
                size="80"
                color="white"
                class="mr-4"
              >
                <v-icon size="50" color="primary">mdi-account</v-icon>
              </v-avatar>
              <div>
                <h1 class="text-h4 text-white font-weight-bold mb-2">
                  ¡Bienvenido!
                </h1>
                <p class="text-h6 text-white opacity-90 mb-0">
                  {{ userName }}
                </p>
              </div>
            </div>
          </v-sheet>

          <!-- Cuerpo de la tarjeta -->
          <v-card-text class="pa-8">
            <v-row>
              <v-col cols="12" class="mb-6">
                <p class="text-body1 text-grey-darken-1 mb-0">
                  Nos alegra que hayas iniciado sesión. Aquí encontrarás acceso a todas las funcionalidades de la aplicación.
                </p>
              </v-col>
            </v-row>

            <!-- Información del usuario -->
            <v-row class="mb-6">
              <v-col cols="12" sm="6">
                <v-card class="pa-4 bg-light-blue-lighten-5 rounded">
                  <v-icon size="32" color="primary" class="mb-2">mdi-email</v-icon>
                  <p class="text-caption text-grey-darken-1 mb-1">Correo Electrónico</p>
                  <p class="text-body2 font-weight-bold">{{ userEmail }}</p>
                </v-card>
              </v-col>
              <v-col cols="12" sm="6">
                <v-card class="pa-4 bg-green-lighten-5 rounded">
                  <v-icon size="32" color="success" class="mb-2">mdi-check-circle</v-icon>
                  <p class="text-caption text-grey-darken-1 mb-1">Estado</p>
                  <p class="text-body2 font-weight-bold">Conectado</p>
                </v-card>
              </v-col>
            </v-row>

            <!-- Botón de cerrar sesión -->
            <v-btn
              color="error"
              variant="outlined"
              class="w-100 text-capitalize"
              prepend-icon="mdi-logout"
              @click="handleLogout"
            >
              Cerrar Sesión
            </v-btn>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const userName = computed(() => authStore.userName)
const userEmail = computed(() => authStore.user?.email || '')

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.bg-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.min-h-screen {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.bg-light-blue-lighten-5 {
  background-color: rgba(33, 150, 243, 0.05);
}

.bg-green-lighten-5 {
  background-color: rgba(76, 175, 80, 0.05);
}
</style>
