# Simonkey Dashboard

Un dashboard moderno de análisis y métricas para la plataforma educativa Simonkey, construido con Next.js 14, TypeScript y Firebase.

## 🚀 Características

- **Dashboard Principal**: Vista general con métricas clave y KPIs en tiempo real
- **Análisis de Usuarios**: Demografías, comportamiento y métricas de engagement
- **Métricas Académicas**: Rendimiento estudiantil y análisis de aprendizaje
- **Gestión de Contenido**: Administración del contenido educativo
- **Panel de Administración**: Monitoreo del sistema y gestión administrativa
- **Configuración**: Personalización y configuración del sistema

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14 con App Router, TypeScript, Tailwind CSS
- **UI Components**: Radix UI primitives con componentes personalizados
- **Charts**: Recharts para visualización de datos
- **Backend**: Firebase Firestore para datos en tiempo real
- **Autenticación**: Público (sin autenticación) para uso de portafolio
- **Icons**: Lucide React
- **Styling**: Tailwind CSS con soporte para modo oscuro

## 📊 Datos Reales

El dashboard se conecta a la base de datos real de Simonkey mostrando:

- **160,000+** usuarios activos mensuales
- **10,000+** usuarios activos diarios
- **95%** tasa de retención
- **4.8/5** calificación promedio
- Métricas de engagement y rendimiento académico reales

## 🚀 Instalación y Uso

### Prerrequisitos

- Node.js 18.17.0 o superior
- npm o yarn

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/rubenelhore/simonkey-dashboard.git
cd simonkey-dashboard
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env.local
```

Agrega tus credenciales de Firebase en `.env.local`:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY=your_private_key
```

4. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

5. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── dashboard/
│   │   ├── page.tsx           # Dashboard principal
│   │   ├── analytics/         # Análisis y métricas
│   │   ├── users/            # Gestión de usuarios
│   │   ├── academic/         # Métricas académicas
│   │   ├── content/          # Gestión de contenido
│   │   ├── admin/            # Panel de administración
│   │   ├── settings/         # Configuración
│   │   └── layout.tsx        # Layout del dashboard
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── ui/                   # Componentes UI base
│   ├── charts/              # Componentes de gráficas
│   └── layout/              # Header y Sidebar
├── lib/
│   ├── firebase.ts          # Cliente Firebase
│   ├── firebase-admin.ts    # Admin Firebase
│   └── utils.ts             # Utilidades
└── services/
    └── real-data.service.ts  # Servicio de datos
```

## 🎨 Características de UI

- **Responsive Design**: Optimizado para desktop, tablet y móvil
- **Dark Mode**: Soporte completo para modo oscuro
- **Componentes Accesibles**: Basados en Radix UI primitives
- **Animaciones**: Transiciones suaves y micro-interacciones
- **Gráficas Interactivas**: Visualizaciones de datos dinámicas

## 📈 Páginas del Dashboard

### Dashboard Principal (`/dashboard`)
- Resumen de métricas clave
- Gráficas de tendencias
- KPIs principales
- Actividad reciente

### Análisis (`/dashboard/analytics`)
- Comportamiento de usuarios
- Patrones de uso
- Métricas de engagement
- Análisis de retención

### Usuarios (`/dashboard/users`)
- Lista de usuarios
- Demografías
- Métricas de actividad
- Segmentación

### Métricas Académicas (`/dashboard/academic`)
- Rendimiento estudiantil
- Progreso de cursos
- Tasas de completitud
- Análisis de dificultad

### Contenido (`/dashboard/content`)
- Gestión de lecciones
- Métricas de contenido
- Popularidad por materia
- Análisis de engagement

### Administración (`/dashboard/admin`)
- Estado del sistema
- Métricas del servidor
- Logs de actividad
- Usuarios administrativos

### Configuración (`/dashboard/settings`)
- Configuración general
- Perfil de usuario
- Notificaciones
- Integraciones

## 🔧 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build de producción
npm run start        # Servidor de producción
npm run lint         # Linter
npm run type-check   # Verificación de tipos
```

## 🌐 Demo

Visita la aplicación en vivo: [Simonkey Dashboard](https://simonkey-dashboard.vercel.app)

## 📱 Sobre Simonkey

Simonkey es una plataforma educativa que utiliza inteligencia artificial para personalizar el aprendizaje de matemáticas y ciencias. Más información en [simonkey.ai](https://www.simonkey.ai).

## 👨‍💻 Autor

**Rubén Elhore**
- Portfolio: [rubenelhore.dev](https://rubenelhore.dev)
- GitHub: [@rubenelhore](https://github.com/rubenelhore)
- LinkedIn: [Rubén Elhore](https://linkedin.com/in/rubenelhore)

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

⭐ Si te gusta este proyecto, no olvides darle una estrella en GitHub!