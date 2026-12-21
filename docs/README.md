# UTEM App — Plataforma de solicitudes interdepartamentales

Documentación completa del proyecto. **Última actualización: 2026-12-01** (sesión de correcciones de seguridad y bugs 

---

## 1. Descripción del proyecto

Aplicación web para gestionar **solicitudes entre departamentos** de una la Universidad Tecnologica Metropolitana. Funciona como un sistema tipo ticketing:

1. Un usuario crea una solicitud dirigida a otro usuario/departamento → se envía un correo de notificación.
2. El destinatario ve la solicitud en su bandeja de entrada y puede marcarla como **solucionada** (otro correo) o **eliminarla** (otro correo).
3. Un administrador puede registrar/eliminar usuarios, ver usuarios y consultar el histórico de solicitudes.

**Stack:**

| Capa | Tecnologías |
|---|---|
| Backend | Node.js + Express 4, Mongoose 6 (MongoDB Atlas), JWT (`express-jwt`/`jsonwebtoken`), bcrypt, nodemailer (Gmail), shortid, dotenv |
| Frontend | **SPA vanilla** (todo el HTML se inyecta desde `app/main.js` con templates string), Bootstrap 5, jQuery + DataTables, SweetAlert2, MicroModal, Google Fonts (Poppins) |
| Infra | Un solo proceso (`api.js`) sirve API y estáticos en el puerto 3000. Sin build, sin framework de frontend, sin tests automatizados, sin git |

---

## 2. Estructura de archivos

```
prueba/
├── api.js                 # Servidor Express: rutas API + estáticos + listen(:3000)
├── auth.controller.js     # Login/register + middlewares isAuthenticated / isAdmin
├── cat.controller.js      # CRUD de categorías (list/create/update/destroy)
├── categoria-model.js     # Modelo Mongoose "Categoria"
├── form.model.js          # Modelo Mongoose "Form" (las solicitudes)
├── user.model.js          # Modelo Mongoose "User"
├── mailer.js              # Transporte nodemailer + 3 plantillas de correo
├── seed-admin.js          # Crea/actualiza el primer administrador (npm run seed)
├── index.html             # Shell vacío: carga CDNs + main.js (servido en "/")
├── .env                   # TODAS las credenciales y configuración (no subir a git)
├── .gitignore             # Excluye .env y node_modules
├── package.json           # scripts: start, seed
├── prueba.css             # CSS raíz (aparentemente sin usar; el front usa app/*/…)
└── app/
    ├── main.js            # Toda la lógica del frontend (~1300 líneas)
    ├── arlogin/           # CSS + imágenes de la pantalla de login
    │   ├── prueba.css
    │   ├── Logo-utem-sustenta.png
    │   └── imagen_2023-11-25_012908871-removebg-preview.png
    ├── armenu/            # CSS + iconos del menú principal (uno.PNG … cinco.PNG)
    │   └── aa.css
    └── asol/              # CSS + logo de la pantalla "nueva solicitud"
        └── aa.css
```

> `app/` se sirve con `express.static('app')`, por eso las rutas de imágenes en el HTML son relativas (`armenu/uno.PNG`, etc.).

---

## 3. Requisitos y ejecución

**Prerrequisitos:** Node.js (probado con v22), acceso a internet (MongoDB Atlas + Gmail) y un `.env` válido.

```bash
npm install
npm run seed      # una sola vez: crea el admin definido en .env (ADMIN_EMAIL / ADMIN_PASSWORD)
npm start          # arranca en http://localhost:3000
```

- **Puerto:** `http://localhost:3000` (configurable con `PORT` en `.env`).

- Si el arranque falla en la conexión a MongoDB, revisa §11 (DNS) y el `MONGODB_URI` de `.env`.

---





| Variable | Propósito |
|---|---|
| `MONGODB_URI` | URI de conexión a MongoDB Atlas (usuario + contraseña + cluster) |
| `PORT` | Puerto del servidor (default 3000) |
| `JWT_SECRET` | Secreto para firmar/validar tokens JWT (fuerza regenerada en 2026-12-01) |
| `MAIL_USER` / `MAIL_PASS` | Cuenta Gmail y *app password* usada por nodemailer |
| `DNS_SERVERS` | DNS que usará Node para resolver Atlas, separados por coma (ver §11) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` / `ADMIN_NOMBRE` | Datos del administrador que crea `npm run seed` |

> ⚠️ **Acceso a los valores:** abrir `.env` con cualquier editor. Si el archivo se pierde, los valores originales quedaban en el histórico de git (no aplica — el proyecto **no tiene git**) y en las credenciales del proveedor (Google Cloud / Atlas).

---

## 5. Modelos de datos (Mongoose → colecciones en la BD `test`)

> La URI de conexión **no especifica nombre de BD**, por lo que Mongoose usa `test` (el `appName=Auth` solo es un etiquetado en Atlas). Las colecciones reales verificadas: `users` (6), `forms` (16), `categorias` (5).

### `User`
| Campo | Tipo | Notas |
|---|---|---|
| `email` | String | único lógico (el login busca por aquí), min 3 |
| `password` | String | hash bcrypt |
| `nombre` | String | **clave de relación** entre solicitudes y usuarios |
| `role` | String | `"Adm"` o `"Usr"` (min 3, por eso existen estos valores) |
| `salt` | String | salt de bcrypt (se guarda redundante) |

### `Form` (una solicitud)
| Campo | Tipo | Notas |
|---|---|---|
| `cortid` | String | ID corto visible para el usuario, generado con shortid (ej. `AUSyXobG9`) |
| `de` | String | **nombre** del usuario que crea la solicitud |
| `para` | String | **nombre** del destinatario |
| `nombre` | String | título de la solicitud |
| `desc` | String | descripción |
| `categoria` | String | categoría (min 5) |
| `dpts` | [String] | departamentos involucrados (checkboxes) |
| `fecha` | String | `YYYY-MM-DD`, `default: () => …` (función, evalúa por documento) |
| `fechafin` | String | `YYYY-MM-DD` al solucionar/eliminar, default `null` |
| `estado` | String | `"Pendiente"` (default) → `"Solucionado"` |

### `Categoria`
| Campo | Tipo |
|---|---|
| `id` | Number, requerido |
| `name` | String, min 3 |

**Relaciones:** no hay referencias ObjectId ni populate. Todo se relaciona por **cadena de nombre** (`form.de === user.nombre`). ⚠️ Si dos usuarios comparten `nombre`, las relaciones se rompen.

---

## 6. Mapa de endpoints

Leyenda de **Auth**: 🔓 público · 🔐 JWT (`isAuthenticated`) · 🛡 JWT + rol `Adm` (`isAdmin`).

| Método | Ruta | Auth | Ownership/Notas |
|---|---|---|---|
| POST | `/login` | 🔓 | Devuelve `{token, role}` |
| POST | `/register` | 🛡 | Solo admin crea usuarios; el `role` del body se respeta (Adm/Usr); devuelve el token crudo (el front no lo usa) |
| GET | `/categorias` | 🔐 | *corregido hoy: era público* |
| POST | `/categorias` | 🔐 | *corregido hoy: era público* |
| PUT/PATCH | `/categorias/:id` | 🔐 | |
| DELETE | `/categorias/:id` | 🔐 | |
| GET | `/users` | 🔐 | Solo `{_id, nombre}` — para el select de destinatarios |
| GET | `/useru` | 🔐 | `{_id, nombre, email, role}` — **sin** password/salt |
| GET | `/infous/:id` | 🔐 | Proyección igual que `/useru` |
| DELETE | `/delus/:id` | 🛡 | Borra usuario (`deleteOne`) |
| GET | `/formu` | 🔐 | Recibidas: `estado=Pendiente` **y** `para = yo` |
| GET | `/formuu` | 🔐 | Enviadas: `estado=Pendiente` **y** `de = yo` |
| GET | `/forhist` | 🛡 | Histórico completo (todas las solicitudes) |
| GET | `/gol/:id` | 🔐 | Detalle por `_id` de Mongo |
| GET | `/bus/:id` | 🔐 | Detalle por `cortid` (búsqueda del usuario) |
| POST | `/nformularios` | 🔐 | Crea solicitud (`de = yo`); guarda primero, correo después |
| PUT | `/solu/:id` | 🔐 | **Solo `form.para` o Adm** (403 estricto); estado → Solucionado + correo |
| DELETE | `/formu/:id` | 🔐 | **Solo `form.de`, `form.para` o Adm**; correo + `deleteOne` |
| — | `/send-email` | — | **Eliminado** (no se usaba desde el front) |

**Estáticos:** `GET /` → `index.html`; `express.static('app')`; cualquier otra ruta → 404 (`Esta página no existe :(`).

**Códigos de error útiles:** 401 sin token/credenciales inválidas · 403 sin rol o sin propiedad · 404 no encontrado · 409 email ya registrado.

---



### Reglas de propiedad (ownership)
| Acción | Permitido para |
|---|---|
| Marcar solucionada (`PUT /solu/:id`) | quien es `form.para`, o Adm |
| Eliminar solicitud (`DELETE /formu/:id`) | quien es `form.de` o `form.para`, o Adm |
| Ver listas | implícito por filtro (`/formu`, `/formuu` filtran por `req.user.nombre`) |
| Histórico, borrar usuarios | solo Adm |

### Registro
No hay registro público. El admin crea usuarios desde el menú *Administrar usuarios* → botón **Registrar** (modal SweetAlert) → `POST /register` con su token. El primer admin se crea con `npm run seed`.

### Sesión expirada (frontend)
`apiFetch()` (ver §8) detecta respuestas **401** y ejecuta `closeSession()`: limpia `localStorage` y recarga → pantalla de login. Evita quedarse en una pantalla rota con token vencido.

---

## 8. Frontend (`app/main.js`)

### Patrón general
No hay router ni framework: cada "vista" es una función `*Template()` que hace `body.innerHTML = template` (string literal con HTML), seguida de una función `*Page()` que llama al template y registra listeners. La navegación es: clic → `e.preventDefault()` → render nueva vista → registrar listeners.

### Vista principal y flujo

```
window.onload
 ├─ ¿localStorage.jwt?  → sí → animalsPage()      (menú principal)
 └─                     → no → loadLoginTemplate() + addLoginListener()
```

**Menú (`loadInitialTemplate`)** — 3 accesos para todos + 2 solo si `localStorage.role === 'Adm'`:
- `#newsol` → nueva solicitud
- `#alsol` → ver solicitudes (submenú: recibidas / enviadas)
- `#buscsol` → buscar por ID
- `#usuari` → administrar usuarios (Adm)
- `#hst` → solicitudes históricas (Adm)

Cada vista tiene `#goback` → vuelve al menú y **re-registra todos los listeners** (patrón repetido en `gobackListener`).

### Vistas y datos

| Vista | Template | Endpoint | Tabla/acción |
|---|---|---|---|
| Nueva solicitud | `loadnewsolTemplate` | `POST /nformularios` | form; `#selectus` se llena con `loadUsers()` (`GET /users`) |
| Recibidas | `recisolTemplate` | `GET /formu` → `cargarDatos()` | DataTables `#miTabla`: detalles / eliminar / marcar solucionado |
| Enviadas | `envisolTemplate` | `GET /formuu` → `cargarDatoss()` | DataTables `#miTablaa`: detalles / eliminar |
| Buscar | `buscTemplate` | `GET /bus/:id` | modal SweetAlert con detalles |
| Usuarios (Adm) | `usuariosTemplate` | `GET /useru` → `cargarUsu()` | DataTables `#Tablausuarios`: eliminar + botón Registrar |
| Históricas (Adm) | `histTemplate` | `GET /forhist` → `cargarhist()` | DataTables `#tblahist`, estado coloreado (rojo/verde) |

- **DataTables:** se destruye (`destroy()`) antes de re-inicializar; `pageLength: 5`; handlers con `$(document).off(...).on(...)` para no duplicar.
- **Modales:** detalles siempre vía `Swal.fire({...})`; confirmaciones destructivas con `confirm()` nativo.

### Utilidades clave
```js
apiFetch(url, options)  // fetch + si responde 401 → closeSession() → lanza error
closeSession()           // borra jwt/role de localStorage y recarga la página
```
12 peticiones autenticadas usan `apiFetch`. Solo quedan `fetch` crudos en: `login`, `register` (con header propio + chequeo 401) y la implementación interna de `apiFetch`.

### Librerías por CDN (cargadas en `index.html` y reinyectadas en templates)
Bootstrap 5.3 CSS+JS, jQuery 3.6/3.7, DataTables 1.11/2.2, SweetAlert2 11, MicroModal, fuentes Poppins. **Nota:** los `<script>` dentro de los templates inyectados por `innerHTML` **no se ejecutan** en los navegadores — el código confía en que las librerías ya estén cargadas desde `index.html`.

---

## 9. Sistema de correo (`mailer.js`)

- Transporte: **Gmail vía nodemailer**, credenciales desde `MAIL_USER`/`MAIL_PASS`.
- 3 plantillas HTML (mismo estilo, colores distintos):

| Función | Disparador | Asunto | Correo destino |
|---|---|---|---|
| `sendMailnuevo` | `POST /nformularios` | "Nueva solicitud" | a `form.para` |
| `sendMail` | `PUT /solu/:id` | "Solicitud solucionada" | a `form.de` |
| `sendMaildelet` | `DELETE /formu/:id` | "Solicitud Eliminada" | a `form.para` |

- **Comportamiento ante fallo:** desde el 2026-12-01 el envío va en `try/catch` interno que solo hace `console.error`. Si Gmail falla, la operación **no se revienta** (la solicitud se guarda/actualiza/borra igual y la API responde OK).


