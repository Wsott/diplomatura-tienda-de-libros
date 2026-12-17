# Grupo 3 – Tienda de libros

Proyecto de la Diplomatura. Es una aplicación web para una librería, con:

- una **parte pública**, que es la tienda: catálogo, carrito, mi cuenta y ayuda;
- una **parte privada**, que es el panel interno: stock, depósito, pedidos, reclamos y reportes de administración.

El diseño sigue los wireframes de la carpeta [`Referencias/`](Referencias/) (versiones Web, Tablet y Mobile).

> **Estado:** en desarrollo. Todavía no hay backend. Los datos son de ejemplo.

## Integrantes

- Emiliano Gómez Olivera
- Gianfranco Ferrero
- Franco Santich
- Facundo Riffo

## Tareas realizadas

| Tarea | Responsable |
|---|---|
| Sección de gestion interna: panel del personal y panel de administración | Emiliano Gómez Olivera |
| Paleta de colores global | Emiliano Gómez Olivera |
| Pantallas públicas 01 a 16 (inicio, catálogo, detalle, carrito, acceso, mi cuenta…) | Gianfranco Ferrero |
| Pantallas públicas 17 a 21 (seguimiento de pedido, consultas y reclamos, ayuda, contacto y 404) | Franco Santich |
| Tokens de tipografía y espaciado, y limpieza del CSS heredado | Franco Santich |

## Pendientes

- Conectar las pantallas a un backend real (login, pedidos, pagos y solicitudes).

## Tecnologías

- React 19 (con React Compiler)
- Vite
- React Router
- Bootstrap 5 (por CDN) y CSS Modules
- Recharts (gráficos)
- ESLint

## Cómo correrlo

Requisitos: Node.js 20 o superior.

```bash
cd frontend
npm install
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run lint       # revisar el código
```

## Direcciones de la aplicación

Al correr `npm run dev`, la terminal muestra la dirección local (`http://localhost:[puerto]`).

| Parte | Dirección |
|---|---|
| Pública (tienda) | `http://localhost:[puerto]/` |
| Privada (panel interno) | `http://localhost:[puerto]/panel` |

## Estructura del proyecto

```
Referencias/          Wireframes (Web, Tablet, Mobile; público y privado)
frontend/
  public/json/        Datos de ejemplo
  src/
    app/              Router, rutas y layouts
    features/         Módulos con sus páginas, componentes y lógica
    shared/           Componentes, modelos, api y utilidades reutilizables
```

Más información sobre la organización anterior y la nueva: [Cambio de estructura del frontend](docs/cambio-estructura-frontend.md).

Propuesta para el servidor: [Arquitectura del backend](docs/arquitectura-backend.md).
