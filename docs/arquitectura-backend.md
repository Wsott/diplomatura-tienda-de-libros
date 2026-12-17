# Arquitectura del backend

El backend se va a organizar por módulos y cada módulo va a tener sus propias capas. 
La idea es mantener juntos los archivos que pertenecen a una misma parte de la tienda, como hacemos en el frontend, pero con carpetas adaptadas a las tareas del servidor.
Esto nos va a ayudar a encontrar con mayor facilidad cada parte del código, trabajar en una funcionalidad sin mezclar todo y facilitar los cambios cuando el proyecto crezca.
 
Vamos a usar **Node.js con Express** para crear la API y **PostgreSQL** para guardar los datos.

## Estructura

```text
backend/
└── src/
    ├── app/                  Configuración de Express e inicio del servidor
    ├── database/             Conexión y cambios de la base de datos
    ├── modules/              Módulos de la librería
    │   ├── acceso/
    │   ├── usuarios/
    │   ├── catalogo/
    │   ├── stock/
    │   ├── carrito/
    │   ├── pedidos/
    │   ├── promociones/
    │   ├── gastos/
    │   └── reportes/
    └── shared/               Código común para varios módulos
```

## Capas de cada módulo

Cada módulo puede tener una estructura como esta:

```text
modules/pedidos/
├── routes/          Direcciones que recibe la API
├── controllers/     Reciben las solicitudes y devuelven respuestas
├── services/        Contienen las reglas y operaciones del módulo
├── repositories/    Se encargan de consultar o guardar datos
├── models/          Representan los datos que maneja el módulo
└── index.js         Punto de entrada del módulo
```