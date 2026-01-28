# Prueba Técnica - Desarrollador Fullstack - Ridery

## Descripción del Proyecto

Desarrollar una aplicación web SPA (Single Page Application) que permita a los usuarios administradores autenticados registrar y visualizar vehículos en el contexto de una empresa de ride hailing (servicio de transporte). La aplicación debe ofrecer una interfaz intuitiva para gestionar el estado de los vehículos y proporcionar una experiencia de usuario fluida y agradable.

---

## Requerimientos Funcionales

### Frontend - Interfaz de Usuario

#### 1. Página de Registro de Usuarios

- Debe permitir el registro/creación de usuarios administradores con credenciales en formato correcto (correo electrónico y contraseña)
- Implementar manejo adecuado de mensajes de error en caso de fallas o errores
- **Importante:** Esta página y la de login serían las únicas páginas sin protección por autenticación

#### 2. Página de Login

- Debe permitir la autenticación de usuarios administradores con credenciales válidas (correo electrónico y contraseña)
- La autenticación debe estar protegida por un sistema de tokens **JWT (JSON Web Token)** para garantizar la seguridad en las sesiones
- Implementar manejo adecuado de mensajes de error en caso de fallas de autenticación, como:
  - Credenciales incorrectas
  - Usuario no registrado
- **Importante:** Esta página y la de registro serían las únicas páginas sin protección por autenticación

#### 3. Página Principal

Una vez autenticado, el usuario administrador debe ser dirigido a una página principal que muestre la lista índice de vehículos registrados en la base de datos.

**Características obligatorias:**
- Cada vehículo debe presentar información clave:
  - Marca
  - Modelo
  - Año de fabricación
  - Estado actual (disponible, en mantenimiento, en servicio)
  - ID único por registro
  - Fecha de creación
  - Fecha de última actualización
  - Usuario creador (administrador)
  - Usuario que realizó última actualización (administrador)
- La lista debe ser **paginada**
- Debe ordenarse de mayor a menor en cuanto a fecha de creación (más recientes primero)
- Manejar el caso para cuando no haya vehículos registrados

**Características deseables:**
- Opciones de filtrado y búsqueda por atributos relevantes (marca, modelo, año de fabricación, ID único)
- Opciones de paginación configurables
- Opciones de ordenamiento (sort)

#### 4. Formulario de Registro de Vehículos

- Los usuarios administradores autenticados podrán agregar nuevos vehículos mediante un formulario
- El formulario debe incluir campos:
  - Marca
  - Modelo
  - Año
  - Estado inicial del vehículo (disponible, en mantenimiento, en servicio)
  - Es deseable que el formulario pueda irse populando en cascada y que los atributos sean cerrados 
- Implementar **validación de los campos en el frontend y backend** para garantizar que los datos ingresados sean correctos y completos

#### 5. Cambio de Estado de Vehículos

- Desde la lista de vehículos, debe ser posible cambiar el estado de un vehículo con opciones predefinidas:
  - "Disponible"
  - "En mantenimiento"
  - "En servicio"
- Al realizar cambios, el usuario debe recibir confirmaciones visuales (p.ej., mensajes de éxito o error) para mejorar la experiencia de uso

---

### Backend - API RESTful

#### Características Obligatorias

- El backend debe implementar una **API RESTful** con **Node.js** y **Express**
- Debe ser capaz de manejar las operaciones **CRUD** (Crear, Leer, Actualizar, Eliminar) sobre los vehículos registrados
- **Mongoose** debe ser el ORM utilizado
- La API debe permitir la autenticación de usuarios mediante tokens **JWT**
- Al iniciar sesión un usuario administrador desde el login, el servidor debe emitir un token JWT que será necesario para realizar las operaciones en el sistema
- Las rutas del API deben estar **protegidas por middleware** para que sólo los usuarios administradores autenticados puedan acceder a ellas
- Es importante **separar la lógica** de:
  - Rutas
  - Controladores
  - Servicios
  - Modelos

#### Validación

- Asegurar que los campos como marca, modelo y estado del vehículo cumplan con restricciones de formato y sean coherentes
- Implementar validación tanto en **creación** como en **actualización** de vehículos

#### Características Deseables

- Script de seeds de datos para la base de datos al iniciar el server por primera vez

---

### Base de Datos - MongoDB

#### Características Obligatorias

- El proyecto debe usar **MongoDB** como base de datos NoSQL para almacenar información tanto de los vehículos como de los usuarios
- La base de datos debe estar estructurada de tal manera que permita realizar búsquedas y modificaciones rápidas en los vehículos
- Se debe crear:
  - Una colección de **usuarios administradores** que almacene las credenciales de autenticación (con **contraseñas encriptadas**)
  - Una colección para los **vehículos**

---

## Requerimientos Técnicos

### Frontend

#### Obligatorios

- Utilizar **Vue.js (v3)** como framework de frontend para construir una interfaz de usuario reactiva y dinámica
- El manejo de estado debe ser eficiente para permitir la actualización inmediata de la lista de vehículos
- Implementar componentes modulares y parametrizados en Vue.js para reutilizar código y mejorar la mantenibilidad del frontend
- Implementar el uso de **layouts globales** (ejemplo: `layout: admin`, `layout: login`, `layout: blank`, etc.)
- Implementar **manejo de estados de carga**
- Implementar **manejo de errores HTTP 4xx y 5xx**
- Trabajar en Vue.js 3 con **script setup** (Ej: `<script setup> </script>`)

#### Muy Deseables

- Separar el código por módulos basados en **Screaming Architecture**
- Trabajar utilizando una galería de componentes como **Vuetify** o **Quasar**
- Uso de **axios** para peticiones al backend
- Uso de **composables**

### Backend

#### Obligatorios

- El backend debe ser desarrollado estrictamente en **Node.js con Express**
- Utilizar una arquitectura adecuada para gestionar las rutas y operaciones del API
- **Deseable**: Implementar clean architecture en backend
- Implementar autenticación mediante **JWT**, garantizando que solo los usuarios administradores autenticados puedan realizar acciones sobre los vehículos
- El backend debe estar configurado de tal manera que **no existan errores de CORS**

### Base de Datos

- **MongoDB** será el sistema de almacenamiento, utilizado junto con **Mongoose** para gestionar los esquemas y validar los datos de los vehículos y usuarios

---

## Entrega

### Repositorio

- El código debe ser alojado en un **repositorio de GitHub**
- Se debe otorgar acceso al evaluador para su revisión

### Documentación - README.md

Incluir un archivo **README.md** con instrucciones detalladas para:

1. Clonar el proyecto
2. Configurar el entorno local
3. Configurar la base de datos MongoDB
4. Obtener las dependencias necesarias
5. Ejecutar tanto el frontend como el backend

**⚠️ IMPORTANTE:** Si no se reciben instrucciones detalladas de cómo correr el proyecto en el archivo README.md, el mismo será **automáticamente rechazado** por el evaluador.

### Características Deseables

- El uso de **contenedores (Docker)** se valorará positivamente
- Código **desplegado en producción** (Se puede utilizar la plataforma de su preferencia)

---

## Criterios de Evaluación

### 1. Funcionalidad (Crítico)

- La aplicación debe cumplir con **todos los requerimientos funcionales y técnicos** especificados
- Debe permitir el registro y visualización de vehículos con autenticación de usuarios
- **Las rutas deben estar protegidas**

### 2. Seguridad (Crítico)

- El sistema debe manejar la autenticación de manera segura usando **tokens JWT**
- Las contraseñas de usuario deben estar **encriptadas en la base de datos**

### 3. Calidad del Código (Alto)

- Claridad y organización del código
- Seguir buenas prácticas de desarrollo:
  - Separación de responsabilidades
  - Modularidad
- Uso de **buenas prácticas de JavaScript**

### 4. Diseño de la Interfaz (Crítico)

- La interfaz debe ser **intuitiva y fácil de usar**
- Permitir una navegación clara para los usuarios
- El diseño debe ser **responsive** (si esto no se cumple, la prueba será descartada por el evaluador)
- Debe verse bien en diferentes tamaños de pantalla:
  - Mobile
  - Tablet
  - Desktop
- Es importante asegurar la **coherencia entre elementos de la UI**
- Hacer un **uso correcto de colores**

### 5. Prompts e IA

- Si se desea utilizar IA para trabajar directamente en el IDE, es deseable ver una carpeta con reglas del proyecto para validar buenas prácticas en ese aspecto
- Se pueden dejar algunos ejempos de prompts igualmente

---

## Resumen de Requisitos Críticos

✅ **Frontend:**
- Vue.js 3 con `<script setup>`
- Autenticación JWT
- Diseño responsive (mobile, tablet, desktop)
- Manejo de estados de carga y errores
- Layouts globales

✅ **Backend:**
- Node.js + Express
- API RESTful con CRUD completo
- Autenticación JWT con rutas protegidas
- Mongoose como ORM
- Validación frontend y backend
- Sin errores CORS

✅ **Base de Datos:**
- MongoDB
- Colección de usuarios (contraseñas encriptadas)
- Colección de vehículos

✅ **Entrega:**
- Repositorio GitHub con acceso al evaluador
- README.md detallado con instrucciones completas
- Código funcional y bien documentado

---

## Tecnologías Requeridas

| Capa | Tecnología | Obligatorio |
|------|------------|-------------|
| Frontend | Vue.js 3 | ✅ |
| Backend | Node.js + Express | ✅ |
| Base de Datos | MongoDB | ✅ |
| ORM | Mongoose | ✅ |
| Autenticación | JWT | ✅ |
| UI Components | Quasar o Vuetify | ⭐ (Deseable) |
| Containerización | Docker | ⭐ (Deseable) |
| Deployment | Cualquier plataforma | ⭐ (Deseable) |


---

## Contacto y Dudas

Para cualquier duda o aclaración sobre la prueba técnica, contactar con el evaluador a través del canal proporcionado.

---

**¡Buena suerte!** 🚀

