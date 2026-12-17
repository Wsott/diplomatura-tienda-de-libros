## Cómo estaba antes

- Las páginas estaban separadas en `src/pages/public` y `src/pages/private`, según fueran de la tienda o del panel interno.
- En `src/features` había carpetas con componentes y lógica de esas páginas.

## Cómo está ahora

Ahora organizamos el código por módulos dentro de `src/features`. Cada módulo reúne las páginas y los archivos que usa para funcionar. Cada módulo tiene la siguiente estructura:

```text
features/carrito/
├── api/          Funciones para obtener o guardar datos
├── components/   Componentes que usa el módulo
├── hooks/        Funciones que ayudan a manejar su lógica
├── pages/        Páginas del módulo
└── index.js      Archivos del módulo que se usan desde afuera
```

Las carpetas `api` y `utils` se usan cuando hacen falta.

## Qué se movió

- Las páginas públicas, como catálogo, carrito y cuenta, pasaron a la carpeta de su módulo.
- Las páginas privadas también se movieron a sus módulos, como `stock`, `pedidos`, `gastos` y `usuarios`.
- Las partes del inicio privado, como los indicadores, las alertas y el gráfico de ventas, se reunieron en `features/panel`.
- El catálogo de stock y los movimientos de stock se agruparon en `features/stock`.
- La gestión de solicitudes y reclamos quedó junto a pedidos, en `features/pedidos`.
- La administración de libros se incorporó a `features/catalogo`.

Después de mover las páginas, eliminamos las carpetas `src/pages/public` y `src/pages/private`.
