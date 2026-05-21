# Login App con Vue 3, Vuetify y Firebase

Una aplicación de login completa y bonita construida con Vue 3, Vuetify 3 y Firebase Authentication.

## ✨ Características

- ✅ **Autenticación con Firebase** - Registro e inicio de sesión seguros
- 👤 **Perfil de Usuario** - Muestra el nombre del usuario autenticado
- 🎨 **Diseño Moderno** - Interfaz bonita y responsiva con Vuetify
- 🔐 **Rutas Protegidas** - Las páginas requieren autenticación
- 📱 **Responsivo** - Funciona perfectamente en móviles y desktop
- 🌈 **Gradientes Atractivos** - Diseño visual moderno

## 🚀 Inicio Rápido

### 1. Clonar o descargar el proyecto

```bash
cd login-vue-vuetify
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Firebase

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Crea un nuevo proyecto
3. Registra una aplicación web
4. Copia las credenciales de configuración

#### 4. Crear archivo .env.local

Crea un archivo `.env.local` en la raíz del proyecto con tus credenciales:

```env
VITE_FIREBASE_API_KEY=tu_api_key_aqui
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_proyecto
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

### 5. Ejecutar la aplicación

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── LoginForm.vue       # Componente de formulario de login
│   └── RegisterForm.vue    # Componente de formulario de registro
├── pages/
│   ├── index.vue           # Página principal/dashboard
│   ├── login.vue           # Página de login
│   ├── register.vue        # Página de registro
│   └── dashboard.vue       # Dashboard con bienvenida
├── router/
│   └── index.ts            # Rutas y guardias de autenticación
├── stores/
│   └── auth.ts             # Store Pinia para autenticación
└── services/
    └── firebase.ts         # Configuración de Firebase
```

## 🔐 Autenticación

### Login
- Email y contraseña
- Validaciones en tiempo real
- Mensajes de error descriptivos

### Registro
- Nombre completo
- Email y contraseña
- Confirmación de contraseña
- Validaciones completas

### Dashboard/Bienvenida
- Muestra el nombre del usuario
- Información del perfil
- Estadísticas del usuario
- Botón para cerrar sesión

## 🛡️ Rutas Protegidas

Las siguientes rutas requieren autenticación:
- `/` - Dashboard principal

Las siguientes rutas no requieren autenticación:
- `/login` - Página de login
- `/register` - Página de registro

Si intentas acceder a una ruta protegida sin estar autenticado, serás redirigido a `/login`.

## 🎨 Personalización

Puedes personalizar:

- **Colores**: Edita `src/plugins/vuetify.ts`
- **Formularios**: Edita los componentes en `src/components/`
- **Páginas**: Edita las páginas en `src/pages/`
- **Temas**: Personaliza el tema de Vuetify

## 🧪 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Verificar tipos TypeScript
npm run type-check

# Linter
npm run lint
```

## 📦 Dependencias Principales

- **Vue 3** - Framework progresivo
- **Vuetify 3** - Librería de componentes Material Design
- **Vue Router 4** - Enrutamiento
- **Pinia** - State management
- **Firebase** - Autenticación en la nube

## 🔒 Notas de Seguridad

- Las contraseñas deben tener al menos 6 caracteres
- Usa HTTPS en producción
- Guarda tus credenciales de Firebase seguras (usa variables de entorno)
- No compartas tu archivo `.env.local`

## 📝 Licencia

MIT

## 🤝 Soporte

Si tienes dudas sobre Firebase, visita la [documentación oficial](https://firebase.google.com/docs/auth).
| [pnpm](https://pnpm.io/installation)                          | `pnpm install` |
| [bun](https://bun.sh/#getting-started)                        | `bun install`  |

After completing the installation, your environment is ready for Vuetify development.

## ✨ Features

- 🖼️ **Optimized Front-End Stack**: Leverage the latest Vue 3 and Vuetify 3 for a modern, reactive UI development experience. [Vue 3](https://v3.vuejs.org/) | [Vuetify 3](https://vuetifyjs.com/en/)
- 🗃️ **State Management**: Integrated with [Pinia](https://pinia.vuejs.org/), the intuitive, modular state management solution for Vue.
- 🚦 **Routing and Layouts**: Utilizes Vue Router for SPA navigation and vite-plugin-vue-layouts-next for organizing Vue file layouts. [Vue Router](https://router.vuejs.org/) | [vite-plugin-vue-layouts-next](https://github.com/loicduong/vite-plugin-vue-layouts-next)
- 💻 **Enhanced Development Experience**: Benefit from TypeScript's static type checking and the ESLint plugin suite for Vue, ensuring code quality and consistency. [TypeScript](https://www.typescriptlang.org/) | [ESLint Plugin Vue](https://eslint.vuejs.org/)
- ⚡ **Next-Gen Tooling**: Powered by Vite, experience fast cold starts and instant HMR (Hot Module Replacement). [Vite](https://vitejs.dev/)
- 🧩 **Automated Component Importing**: Streamline your workflow with unplugin-vue-components, automatically importing components as you use them. [unplugin-vue-components](https://github.com/antfu/unplugin-vue-components)
- 🛠️ **Strongly-Typed Vue**: Use vue-tsc for type-checking your Vue components, and enjoy a robust development experience. [vue-tsc](https://github.com/johnsoncodehk/volar/tree/master/packages/vue-tsc)

These features are curated to provide a seamless development experience from setup to deployment, ensuring that your Vuetify application is both powerful and maintainable.

## 💡 Usage

This section covers how to start the development server and build your project for production.

### Starting the Development Server

To start the development server with hot-reload, run the following command. The server will be accessible at [http://localhost:3000](http://localhost:3000):

```bash
yarn dev
```

(Repeat for npm, pnpm, and bun with respective commands.)

> Add NODE_OPTIONS='--no-warnings' to suppress the JSON import warnings that happen as part of the Vuetify import mapping. If you are on Node [v21.3.0](https://nodejs.org/en/blog/release/v21.3.0) or higher, you can change this to NODE_OPTIONS='--disable-warning=5401'. If you don't mind the warning, you can remove this from your package.json dev script.

### Building for Production

To build your project for production, use:

```bash
yarn build
```

(Repeat for npm, pnpm, and bun with respective commands.)

Once the build process is completed, your application will be ready for deployment in a production environment.

## 💪 Support Vuetify Development

This project is built with [Vuetify](https://vuetifyjs.com/en/), a UI Library with a comprehensive collection of Vue components. Vuetify is an MIT licensed Open Source project that has been made possible due to the generous contributions by our [sponsors and backers](https://vuetifyjs.com/introduction/sponsors-and-backers/). If you are interested in supporting this project, please consider:

- [Requesting Enterprise Support](https://support.vuetifyjs.com/)
- [Sponsoring John on Github](https://github.com/users/johnleider/sponsorship)
- [Sponsoring Kael on Github](https://github.com/users/kaelwd/sponsorship)
- [Supporting the team on Open Collective](https://opencollective.com/vuetify)
- [Becoming a sponsor on Patreon](https://www.patreon.com/vuetify)
- [Becoming a subscriber on Tidelift](https://tidelift.com/subscription/npm/vuetify)
- [Making a one-time donation with Paypal](https://paypal.me/vuetify)

## 📑 License
[MIT](http://opensource.org/licenses/MIT)

Copyright (c) 2016-present Vuetify, LLC
