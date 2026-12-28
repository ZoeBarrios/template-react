# ⚛️ Template React

La base que uso para empezar una aplicación web con React: login, rutas protegidas, conexión con la API, tema claro y oscuro, y tests ya configurados.

Funciona directo con [template-nest](https://github.com/ZoeBarrios/template-nest).

## Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · TanStack Query · React Router · React Hook Form y Zod · Zustand · Vitest

## Cómo usarlo

Necesitás Node.js 24 y la API de [template-nest](https://github.com/ZoeBarrios/template-nest) en marcha. Tocá **Use this template** en GitHub o clonalo:

```bash
git clone https://github.com/ZoeBarrios/template-react.git mi-app
cd mi-app
npm install
npm run dev
```

La app queda en `http://localhost:5173`. En desarrollo, Vite reenvía `/api` a `http://localhost:3000`, así que no hace falta configurar nada más.

## Qué incluye

- **Login y registro**, con los errores de la API en cada campo.
- **Rutas protegidas:** sin sesión van al login y después vuelven a la página pedida.
- **Sesión en una cookie `httpOnly`:** el código de la app nunca toca el token.
- **Página de tareas** como ejemplo de listar, crear, modificar y borrar.
- **Avisos de error** automáticos para cualquier cambio que falle.

## Estructura

```
src/
  app/          inicio de la app, rutas y estilos
  components/   componentes compartidos
  features/     una carpeta por sección: datos, páginas y validaciones
  layouts/      estructura de las páginas
  lib/          cliente HTTP y utilidades
  stores/       estado global (tema)
```

Para cambiar la identidad visual alcanza con editar los colores de `src/app/index.css`.

## Comandos

| Comando         | Qué hace                              |
| --------------- | ------------------------------------- |
| `npm run dev`   | Desarrollo                            |
| `npm run build` | Revisa los tipos y compila en `dist/` |
| `npm run lint`  | Revisa el código                      |
| `npm test`      | Tests                                 |

## Al publicarlo

Lo más simple es servir la app y la API en el mismo dominio, con `/api` apuntando a la API. Si están separadas, configurá `VITE_API_URL` y agregá el dominio en `CORS_ORIGIN` de la API. La cookie solo viaja entre subdominios del mismo sitio.

## Licencia

[MIT](LICENSE)

---

Hecho por [Zoe Barrios](https://zoemb.site)
