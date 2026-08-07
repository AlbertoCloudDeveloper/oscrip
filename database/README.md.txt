# OSCRIP

Plataforma web para la creación de tiendas virtuales orientadas a la venta de servicios y productos digitales.

---

# Descripción

OSCRIP es un proyecto desarrollado como parte de las evidencias del programa de formación del SENA.

La plataforma permite que un usuario cree y administre su propia tienda virtual, personalice su apariencia y publique servicios o productos digitales para ser comercializados en línea.

El proyecto fue diseñado siguiendo una arquitectura cliente-servidor, separando el Frontend, Backend y Base de Datos para facilitar su mantenimiento y escalabilidad.

---

# Tecnologías utilizadas

## Frontend

- Next.js
- React
- HTML5
- CSS3
- JavaScript
- TypeScript
- Tailwind CSS

## Backend

- Node.js
- Express.js
- REST API

## Base de Datos

- PostgreSQL 18

## Herramientas

- Visual Studio Code
- Git
- GitHub
- pgAdmin 4
- Git Bash
- npm

---

# Arquitectura del proyecto

```
OSCRIP
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── index.js
│   └── package.json
│
├── frontend
│   ├── app
│   ├── public
│   ├── package.json
│   └── ...
│
├── database
│   ├── 01_usuarios.sql
│   ├── 02_tiendas.sql
│   ├── 03_plantillas.sql
│   ├── 04_categorias.sql
│   ├── 05_tienda_plantilla.sql
│   ├── 06_personalizacion.sql
│   ├── 07_productos.sql
│   ├── 08_pedidos.sql
│   ├── 09_detalle_pedido.sql
│   ├── 10_descargas.sql
│   ├── 11_categorias_productos.sql
│   └── README.md
│
├── LICENSE
└── README.md
```

---

# Modelo de Base de Datos

El proyecto utiliza PostgreSQL 18.

Las tablas principales son:

- Usuarios
- Tiendas
- Plantillas
- Categorías
- Tienda_Plantilla
- Personalización
- Productos
- Pedidos
- Detalle_Pedido
- Descargas
- Categorías_Productos

---

# Instalación

## Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

---

## Entrar al proyecto

```bash
cd oscrip
```

---

# Instalación del Frontend

```bash
cd frontend

npm install

npm run dev
```

Aplicación disponible en:

```
http://localhost:3000
```

---

# Instalación del Backend

```bash
cd backend

npm install

node index.js
```

Servidor disponible en:

```
http://localhost:3001
```

---

# Base de Datos

Crear la base de datos:

```sql
CREATE DATABASE oscrip;
```

Abrir la base de datos en PostgreSQL y ejecutar los scripts en el siguiente orden:

```
01_usuarios.sql

02_tiendas.sql

03_plantillas.sql

04_categorias.sql

05_tienda_plantilla.sql

06_personalizacion.sql

07_productos.sql

08_pedidos.sql

09_detalle_pedido.sql

10_descargas.sql

11_categorias_productos.sql
```

---

# Funcionalidades

Actualmente el proyecto incluye:

- Registro de usuarios
- Gestión de tiendas
- Catálogo de plantillas
- Personalización de tiendas
- Administración de categorías
- Publicación de servicios
- Gestión de pedidos
- Detalle de pedidos
- Registro de descargas

---

# Frontend desarrollado

Las vistas implementadas son:

- Home
- Login
- Registro
- Dashboard
- Create Store
- Customize Store
- Mi Tienda
- Servicios
- Perfil

---

# Próximas etapas

El desarrollo continuará con:

- Conexión del Backend con PostgreSQL.
- Implementación del patrón MVC.
- Desarrollo de la API REST.
- Integración del Frontend con la API.
- Sistema de autenticación.
- Gestión de pagos.
- Despliegue del proyecto.

---

# Convenciones

El proyecto utiliza las siguientes convenciones:

- Nombres de tablas en minúsculas.
- Claves primarias mediante `SERIAL`.
- Claves foráneas con integridad referencial.
- Índices para optimizar consultas.
- Código organizado por módulos.
- Arquitectura MVC para el Backend.

---

# Licencia

Este proyecto se distribuye únicamente con fines académicos como parte de las evidencias del programa de formación del SENA.

---

# Autor

Proyecto desarrollado por **Carlos Alberto Díaz Jiménez**.

Asistencia técnica durante el diseño, arquitectura e implementación mediante ChatGPT.

---

# Versión

OSCRIP v1.0