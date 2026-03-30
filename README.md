# ⚡ Soft Jobs - Fullstack Platform

**Soft Jobs** es una aplicación fullstack diseñada para la gestión y búsqueda de ofertas laborales en el sector tecnológico. El proyecto se centra en la implementación de un sistema de autenticación robusto y una experiencia de usuario fluida y moderna.

## 🚀 Características

- **Autenticación Segura:** Registro e inicio de sesión de usuarios utilizando **JSON Web Tokens (JWT)**.
- **Rutas Protegidas:** Acceso restringido a perfiles de usuario mediante validación de tokens en el cliente y servidor.
- **Arquitectura REST:** Endpoints estructurados para la gestión de usuarios y datos de perfil.

## 🛠️ Stack Tecnológico

### Backend

- **Node.js** & **Express**
- **PostgreSQL** (Base de datos relacional)
- **JWT** (Autenticación basada en tokens)
- **Bcrypt** (Encriptación de contraseñas)

### Frontend

- **React.js** (Vite)
- **React Router Dom** (Gestión de rutas)
- **Axios** (Consumo de API)
- **Context API** (Manejo de estado global de autenticación)

## 📦 Instalación y Configuración

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/barbarasagredo/Soft-Jobs.git](https://github.com/barbarasagredo/Soft-Jobs.git)
   ```
2. **Configurar el Backend:**

Navega a la carpeta del servidor.

Instala las dependencias: `npm install`

Crea un archivo .env con tus credenciales de PostgreSQL y un SECRET_KEY para JWT.

Inicia el servidor:`npm run dev`

3. **Configurar el Frontend:**

Navega a la carpeta del cliente.

Instala las dependencias:` npm install`

Inicia la aplicación:` npm run dev`

---

### Desarrollado por

Barbara Sagredo - 2026 🎲
