# 📚 Proyecto 7 — API REST de Libros con Autenticación

API REST construida con Node.js, Express y MongoDB Atlas. Incluye autenticación con JWT, roles de usuario (admin/user) y operaciones CRUD completas para Libros, Autores y Usuarios.

---

## 🛠️ Tecnologías utilizadas

- **Node.js** — Entorno de ejecución de JavaScript
- **Express** — Framework web
- **MongoDB Atlas** — Base de datos en la nube
- **Mongoose** — ODM para MongoDB
- **JWT (jsonwebtoken)** — Autenticación basada en tokens
- **bcrypt** — Encriptación de contraseñas
- **dotenv** — Variables de entorno
- **cors** — Política de acceso entre dominios
- **nodemon** — Reinicio automático en desarrollo

---

## 📁 Estructura del proyecto

```
RTC-PROYECTO-7-LIBROS/
├── src/
│   ├── api/
│   │   ├── controllers/
│   │   │   ├── books.js
│   │   │   ├── authors.js
│   │   │   └── users.js
│   │   ├── models/
│   │   │   ├── Book.js
│   │   │   ├── Author.js
│   │   │   └── Users.js
│   │   └── routes/
│   │       ├── books.js
│   │       ├── authors.js
│   │       └── users.js
│   ├── config/
│   │   ├── db.js
│   │   └── jwt.js
│   ├── data/
│   │   └── seed.js
│   └── middlewares/
│       └── auth.js
├── .env
├── .gitignore
├── index.js
└── package.json
```

---

## ⚙️ Instalación

1. Clona el repositorio:

```bash
git clone < https://github.com/FernandoDapia/Proyecto-7-API-REST-AUTH.git >
cd RTC-PROYECTO-7-LIBROS
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` en la carpeta raíz:

```env
BD_URL=mongodb+srv://<usuario>:<contraseña>@cluster.mongodb.net/<nombre-bd>
PORT=3000
JWT_SECRET=tu_clave_secreta
```

4. Carga los datos de prueba en la base de datos:

```bash
npm run seed
```

5. Arranca el servidor:

```bash
npm run dev
```

---

## 🔐 Autenticación

Esta API utiliza autenticación con **JWT (JSON Web Token)**.

Para acceder a las rutas protegidas, incluye el token en la cabecera de la petición:

```
Authorization: Bearer <tu_token>
```

Obtén el token haciendo login en `POST /api/v1/users/login`.

### Roles de usuario

| Rol     | Permisos                                              |
| ------- | ----------------------------------------------------- |
| `user`  | GET de todos los recursos, gestionar su propio perfil |
| `admin` | Acceso completo — todas las operaciones CRUD          |

### Usuarios de prueba del Seed

| Email          | Contraseña | Rol   |
| -------------- | ---------- | ----- |
| admin@test.com | admin123   | admin |
| user@test.com  | user123    | user  |

---

## 📖 Endpoints de la API

### 👤 Usuarios

| Método | Endpoint                 | Auth       | Descripción                |
| ------ | ------------------------ | ---------- | -------------------------- |
| POST   | `/api/v1/users/register` | ❌         | Registrar un nuevo usuario |
| POST   | `/api/v1/users/login`    | ❌         | Login y obtener token JWT  |
| GET    | `/api/v1/users`          | ✅ Admin   | Obtener todos los usuarios |
| GET    | `/api/v1/users/:id`      | ✅ Usuario | Obtener usuario por ID     |
| PUT    | `/api/v1/users/:id`      | ✅ Usuario | Actualizar usuario         |
| DELETE | `/api/v1/users/:id`      | ✅ Usuario | Eliminar usuario           |

#### Register — Cuerpo de la petición

```json
{
  "name": "Juan García",
  "email": "juan@ejemplo.com",
  "password": "contraseña123"
}
```

#### Login — Cuerpo de la petición

```json
{
  "email": "juan@ejemplo.com",
  "password": "contraseña123"
}
```

#### Login — Respuesta

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "name": "Juan García",
    "email": "juan@ejemplo.com",
    "role": "user",
    "password": null
  }
}
```

---

### 📚 Libros

| Método | Endpoint                     | Auth     | Descripción               |
| ------ | ---------------------------- | -------- | ------------------------- |
| GET    | `/api/v1/books`              | ❌       | Obtener todos los libros  |
| GET    | `/api/v1/books/:id`          | ❌       | Obtener libro por ID      |
| GET    | `/api/v1/books/genre/:genre` | ❌       | Obtener libros por género |
| POST   | `/api/v1/books`              | ✅ Admin | Crear un nuevo libro      |
| PUT    | `/api/v1/books/:id`          | ✅ Admin | Actualizar un libro       |
| DELETE | `/api/v1/books/:id`          | ✅ Admin | Eliminar un libro         |

#### Géneros disponibles

`fiction` · `non-fiction` · `mystery` · `fantasy` · `biography` · `science`

#### Crear Libro — Cuerpo de la petición

```json
{
  "title": "El Alquimista",
  "image": "https://ejemplo.com/imagen.jpg",
  "price": 11.99,
  "genre": "fiction",
  "author": "<id_del_autor>"
}
```

---

### ✍️ Autores

| Método | Endpoint              | Auth     | Descripción               |
| ------ | --------------------- | -------- | ------------------------- |
| GET    | `/api/v1/authors`     | ❌       | Obtener todos los autores |
| GET    | `/api/v1/authors/:id` | ❌       | Obtener autor por ID      |
| POST   | `/api/v1/authors`     | ✅ Admin | Crear un nuevo autor      |
| PUT    | `/api/v1/authors/:id` | ✅ Admin | Actualizar un autor       |
| DELETE | `/api/v1/authors/:id` | ✅ Admin | Eliminar un autor         |

#### Crear Autor — Cuerpo de la petición

```json
{
  "name": "Stephen King",
  "nationality": "Americano",
  "image": "https://ejemplo.com/imagen.jpg"
}
```

---

## 🗄️ Modelos de datos

### Book (Libro)

```js
{
  title:   String (requerido),
  image:   String (requerido),
  price:   Number (requerido),
  genre:   String (requerido, enum),
  author:  ObjectId → ref: Author
}
```

### Author (Autor)

```js
{
  name:        String (requerido),
  nationality: String (requerido),
  image:       String,
  books:       [ObjectId] → ref: Book
}
```

### User (Usuario)

```js
{
  name:     String (requerido),
  email:    String (requerido, único),
  password: String (requerido, encriptado con bcrypt),
  role:     String (enum: "user" | "admin", por defecto: "user"),
  books:    [ObjectId] → ref: Book
}
```

---

## 🔗 Relaciones entre colecciones

- **Book → Author**: Un libro tiene un autor (`author: ObjectId`)
- **Author → Books**: Un autor tiene muchos libros (`books: [ObjectId]`)
- **User → Books**: Un usuario puede tener muchos libros en su biblioteca (`books: [ObjectId]`)

---

## 📜 Scripts disponibles

```bash
npm run dev    # Arrancar servidor con nodemon (desarrollo)
npm run start  # Arrancar servidor con node (producción)
npm run seed   # Cargar datos de prueba en la base de datos
```
