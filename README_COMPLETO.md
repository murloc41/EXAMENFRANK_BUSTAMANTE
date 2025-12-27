# 🎫 Eventos App - Aplicación Móvil Ionic

Aplicación móvil híbrida desarrollada con **Ionic + Angular** para la gestión inteligente de eventos y actividades con funcionalidades avanzadas de notificación, sincronización y accesibilidad.

## 📋 Características Principales

### 1. **Gestión de Eventos**
- ✅ Crear, editar, eliminar y consultar eventos
- ✅ Especificar ubicación, fecha/hora, descripción
- ✅ Marcar asistencia (RSVP)
- ✅ Eventos en línea y presenciales

### 2. **Notificaciones en Tiempo Real**
- 🔔 Push notifications con Capacitor
- ⏰ Recordatorios locales programados
- 📍 Alertas por proximidad (GPS)
- 🎯 Notificaciones configurables por evento

### 3. **Sincronización de Calendarios**
- 📅 Exportar eventos a ICS (compatible Google Calendar, Outlook, Apple Calendar)
- 🔄 Sincronización bidireccional de eventos
- 💾 Importar eventos desde calendarios externos

### 4. **Almacenamiento y Sincronización**
- 📦 Almacenamiento local (Preferences + SQLite)
- 🌐 Sincronización offline-first
- ☁️ Backend con Firebase Firestore
- 🔗 Autenticación con Firebase Auth

### 5. **Accesibilidad (WCAG 2.1 AA)**
- 🎨 Modo de contraste alto
- 📝 Soporte para texto grande
- 🎤 Compatible con lectores de pantalla (VoiceOver, TalkBack)
- ⌨️ Navegación completa por teclado
- 👆 Áreas táctiles mínimo 44x44px

### 6. **Seguridad y Pruebas**
- 🔐 Autenticación y autorización con Firebase
- 🧪 Tests unitarios (Jasmine/Karma)
- 🤖 Tests E2E (Appium/Playwright)
- ✅ Auditorías de seguridad e accesibilidad

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| **Frontend** | Ionic 8, Angular 20, TypeScript |
| **Backend/DB** | Firebase Firestore, Firebase Auth |
| **Offline Storage** | Capacitor Preferences, SQLite |
| **Push** | Capacitor Push Notifications |
| **Calendario** | Share API (ICS export) |
| **Pruebas** | Jasmine, Karma, Appium, Playwright |
| **CI/CD** | GitHub Actions (opcional) |

---

## 📁 Estructura del Proyecto

```
eventos-app/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   ├── event.model.ts
│   │   │   └── user-settings.model.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts              # Firebase Auth
│   │   │   ├── event.service.ts             # CRUD + Offline Sync
│   │   │   ├── notification.service.ts      # Push + Local Notifications
│   │   │   ├── calendar.service.ts          # ICS Export
│   │   │   └── accessibility.service.ts     # WCAG Compliance
│   │   ├── tab1/ (Eventos - Lista)
│   │   ├── tab2/ (Crear Evento)
│   │   └── tab3/ (Perfil y Ajustes)
│   ├── environments/
│   │   ├── environment.ts (dev)
│   │   └── environment.prod.ts
│   └── theme/
├── e2e/
│   └── tests/
│       └── evento.e2e.ts                   # Tests Appium/Playwright
├── capacitor.config.ts
├── package.json
└── README.md
```

---

## 🚀 Guía de Instalación y Uso

### Requisitos Previos
- **Node.js** >= 18
- **npm** >= 9
- **Ionic CLI** >= 7 (`npm install -g @ionic/cli`)
- **Git**

### Instalación

```bash
# 1. Clonar o descargar el proyecto
cd eventos-app

# 2. Instalar dependencias
npm install

# 3. Configurar Firebase (copiar credenciales en src/environments/environment.ts)
# Reemplaza YOUR_API_KEY, etc. con datos del proyecto Firebase

# 4. Inicializar Capacitor (si no lo está)
npx cap init eventos-app io.ionic.starter

# 5. Agregar plataformas nativas
npx cap add ios    # MacOS requerido
npx cap add android # Android SDK requerido

# 6. Sincronizar código nativo
npx cap sync
```

### Desarrollo

```bash
# Servidor web local (desarrollo)
ionic serve

# Simulador iOS (macOS)
ionic capacitor run ios --livereload

# Emulador Android
ionic capacitor run android --livereload

# Compilación para producción
ng build --configuration production
npx cap build ios
npx cap build android
```

### Pruebas

```bash
# Tests unitarios
npm test

# Tests unitarios con cobertura
npm test -- --code-coverage

# Tests E2E (requiere app compilada)
npm run e2e

# Linting
npm run lint
```

---

## 📱 Flujos de Usuario Clave

### 1. Crear Evento
1. Usuario toca **TAB "Crear"**
2. Completa formulario (título, fecha, ubicación)
3. Selecciona recordatorio (ej: 15 min antes)
4. Toca "Crear Evento"
5. Evento se guarda offline y se sincroniza cuando hay conexión

### 2. Recibir Notificación
1. Sistema programa recordatorio local
2. A la hora especificada → notificación push
3. Usuario toca notificación → abre detalles del evento
4. Puede cambiar asistencia (RSVP)

### 3. Exportar a Calendario
1. Usuario abre evento
2. Toca botón "Compartir"
3. Selecciona "Google Calendar" / "Exportar ICS"
4. El evento se sincroniza automáticamente

### 4. Modo Accesible
1. Usuario va a **Perfil** → Ajustes
2. Activa "Contraste Alto" o "Texto Grande"
3. UI se adapta al instante
4. Preferencias se guardan localmente

---

## 🔐 Configuración Firebase

### Pasos para Setup

1. **Crear proyecto en [Firebase Console](https://console.firebase.google.com)**
2. **Habilitar servicios:**
   - ✅ Authentication (Email/Password)
   - ✅ Firestore Database (Modo Test)
   - ✅ Cloud Messaging (FCM)
   - ✅ Storage (para fotos de eventos)

3. **Copiar credenciales** de "Configuración del proyecto" → "Apps"
4. **Reemplazar en `environment.ts`:**
   ```typescript
   firebase: {
     apiKey: 'tu_api_key_real',
     authDomain: 'tu_proyecto.firebaseapp.com',
     projectId: 'tu_proyecto_id',
     storageBucket: 'tu_proyecto.appspot.com',
     messagingSenderId: '123456789',
     appId: '1:123456789:web:abcd1234'
   }
   ```

5. **Reglas Firestore** (test mode, cambiar en producción):
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

---

## 📊 Modelos de Datos

### EventItem
```typescript
{
  id: string;
  title: string;
  description?: string;
  location?: string;
  startDate: string;          // ISO 8601
  endDate?: string;
  isOnline?: boolean;
  remindersMinutes?: number[];
  tags?: string[];
  organizerId?: string;
  attending: boolean;
  synced: boolean;
  createdAt: string;
  updatedAt: string;
}
```

### UserSettings
```typescript
{
  notificationsEnabled: boolean;
  reminderMinutes: number;
  prefersHighContrast: boolean;
  prefersLargeText: boolean;
  calendarSyncEnabled: boolean;
}
```

---

## ♿ Accesibilidad (WCAG 2.1 AA)

### Implementadas:
- ✅ **Etiquetas ARIA** en todos los componentes
- ✅ **Contraste mínimo 4.5:1** (texto normal)
- ✅ **Área táctil mínimo 44x44 px**
- ✅ **Navegación por teclado completa**
- ✅ **Modo alto contraste** (toggle en Perfil)
- ✅ **Modo texto grande** (toggle en Perfil)
- ✅ **Compatible TalkBack (Android) / VoiceOver (iOS)**
- ✅ **Estructura semántica HTML correcta**

### Testing:
```bash
# Verificar accesibilidad con axe
npm install --save-dev @axe-core/react

# Auditoría manual
# 1. Activar VoiceOver (iOS: Settings > Accessibility > VoiceOver)
# 2. Activar TalkBack (Android: Settings > Accessibility > TalkBack)
# 3. Navegar por toda la app solo con gestos
```

---

## 🧪 Pruebas Incluidas

### Unitarias (Jasmine/Karma)
- `event.service.spec.ts` - CRUD de eventos, sincronización
- `notification.service.spec.ts` - Push, recordatorios
- `auth.service.spec.ts` - Login, logout, registro
- `accessibility.service.spec.ts` - Toggles de contraste

### E2E (Appium/Playwright)
```typescript
// Ejemplo: Crear evento y verificar notificación
test('should create event and schedule notification', async () => {
  await page.goto('http://localhost:4200');
  await page.click('ion-tab-button[tab="crear"]');
  await page.fill('ion-input[placeholder="Ej: Conferencia..."]', 'Mi Evento');
  await page.fill('ion-input[type="datetime-local"]', '2025-12-31T10:00');
  await page.click('ion-button:has-text("Crear Evento")');
  // Verificar notificación programada
});
```

---

## 📈 Mejoras Futuras

- [ ] Integración real con Google Calendar API
- [ ] Map view de eventos por ubicación
- [ ] Chat/Comentarios en eventos
- [ ] Notificaciones por SMS
- [ ] Exportación a PDF
- [ ] Búsqueda avanzada y filtros
- [ ] Sincronización en tiempo real (WebSockets)
- [ ] Foto de perfil de usuario
- [ ] Modo oscuro

---

## 🐛 Troubleshooting

### "Cannot find module 'firebase'"
```bash
npm install firebase @angular/fire
```

### Push notifications no funcionan en web
→ Solo funcionan en dispositivos móviles (iOS/Android) vía Capacitor

### Firestore no se conecta
→ Verifica credenciales en `environment.ts` y reglas de seguridad

### Tests fallan
```bash
npm test -- --watch
# Debugging: npm test -- --browsers=Chrome --watch
```

---

## 📄 Licencia

Proyecto educativo. Libre para usar y modificar.

---

## 👥 Autores

**Nombres integrantes grupo**

---

## 📞 Soporte

Para problemas o dudas:
1. Revisar documentación oficial:
   - [Ionic Docs](https://ionicframework.com/docs)
   - [Angular Docs](https://angular.io/docs)
   - [Firebase Docs](https://firebase.google.com/docs)
2. Crear issue en GitHub

---

**Última actualización:** Diciembre 2025
