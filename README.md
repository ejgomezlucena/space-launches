# 🚀 Space Launches Explorer

Aplicación web desarrollada con **React, Vite y Chakra UI** que permite explorar lanzamientos espaciales utilizando la API pública de **The Space Devs**.

La aplicación muestra una lista de lanzamientos espaciales históricos, permite consultar los detalles de cada misión y acceder a información sobre el cohete utilizado.

---

# 🛰 Descripción

Space Launches Explorer es una aplicación web que consume datos de la API pública **The Space Devs Launch Library** para mostrar información sobre lanzamientos espaciales.

La aplicación permite:

- Visualizar lanzamientos espaciales históricos
- Consultar detalles completos de cada misión
- Ver información del cohete utilizado
- Navegar entre diferentes vistas mediante **React Router**

---

# 🧰 Tecnologías utilizadas

- **React 19**
- **Vite**
- **Chakra UI**
- **React Router**
- **DayJS**
- **React Icons**
- **JavaScript (ES6+)**
- **REST API**

---

# 🌍 API utilizada

La aplicación consume datos de la API pública:

```
https://ll.thespacedevs.com/2.3.0/
```

Endpoints utilizados:

```
GET /launches/?limit=10&mode=list
GET /launches/{launchId}
```

Documentación oficial:

```
https://thespacedevs.com/llapi
```

---

# 📂 Estructura del proyecto

```
src
│
├─ assets
│   └─ spacedevs.png
│
├─ components
│   ├─ LaunchItem.jsx
│   ├─ LaunchList.jsx
│   ├─ LaunchDetails.jsx
│   ├─ RocketDetails.jsx
│   │
│   └─ ui
│       ├─ provider.jsx
│       ├─ color-mode.jsx
│       ├─ tooltip.jsx
│       └─ toaster.jsx
│
├─ services
│   └─ launches.js
│
├─ App.jsx
└─ main.jsx
```

---

# ⚙️ Instalación

Clonar el repositorio:

```bash
git clone https://github.com/tuusuario/space-launches.git
```

Entrar en el proyecto:

```bash
cd space-launches
```

Instalar dependencias:

```bash
npm install
```

---

# ▶️ Ejecutar el proyecto

Iniciar servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador:

```
http://localhost:5173
```

---

# 📄 Funcionalidades

## Lista de lanzamientos

La página principal muestra una lista de lanzamientos espaciales obtenidos desde la API.

Cada lanzamiento incluye:

- Nombre de la misión
- Año de lanzamiento
- Fecha de lanzamiento
- Estado del lanzamiento
- Imagen representativa de la misión

---

## Detalles del lanzamiento

Al seleccionar **More Details**, se accede a una página con información ampliada del lanzamiento.

Ruta:

```
/launch/:launchId
```

Información mostrada:

- Nombre de la misión
- Fecha de lanzamiento
- Estado del lanzamiento
- Imagen del lanzamiento

---

## Información del cohete

Desde la página de detalles se puede acceder a información del cohete utilizado en la misión.

Ruta:

```
/rocket/:launchId
```

Datos mostrados:

- Nombre del cohete
- Familia del cohete
- Fabricante
- Descripción

---

# 🧭 Rutas de la aplicación

```
/                 -> Lista de lanzamientos
/launch/:launchId -> Detalles del lanzamiento
/rocket/:launchId -> Información del cohete
```

---

# 🎨 Interfaz

La interfaz está construida utilizando **Chakra UI**, lo que permite:

- Componentes reutilizables
- Diseño consistente
- Arquitectura modular
- Desarrollo rápido de interfaces

---

# 📅 Manejo de fechas

Las fechas de lanzamiento se formatean utilizando **DayJS** con localización en español.

Ejemplo:

```
4 octubre, 1957
```

---

# 👨‍💻 Autor

**Enrique José Gómez Lucena**
Desarrollador de Aplicaciones Multiplataforma
---

# 📜 Licencia

Este proyecto se distribuye bajo la licencia **MIT License**.

Puedes usar, modificar y distribuir este software libremente siempre que se incluya la licencia original.

```
MIT License

Copyright (c) 2026 Enrique José Gómez Lucena

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files to deal in the Software
without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies.
```
