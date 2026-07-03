# Mundial Panini Tracker

Aplicación web para llevar el control del álbum de estampas del Mundial 2026, pensada para coleccionistas que quieren saber exactamente qué les falta, qué tienen repetido y qué tan cerca están de completar cada selección.

## Funcionalidades

- **Panel general del álbum**: porcentaje de avance, total de estampas obtenidas, faltantes y duplicadas, con desglose por confederación (CONMEBOL, UEFA, CONCACAF, CAF, AFC, OFC) y por sección (Panini, FIFA World Cup, Coca-Cola).
- **Vista por selección**: grid de figuritas de cada equipo con su estado — tengo, falta o duplicada (con contador de copias) — y filtros rápidos para ver solo lo que falta o lo repetido.
- **Alta rápida de figuritas**: búsqueda por código o nombre con autocompletado, para marcar varias estampas obtenidas en segundos.
- **Equipos completos y "casi completos"**: secciones dedicadas que resaltan las selecciones que ya terminaste y las que están a un par de estampas de completarse.
- **Cuentas de usuario**: registro e inicio de sesión, para que el progreso del álbum se guarde por usuario.
- **Interfaz bilingüe**: soporte completo en español e inglés, con modo claro, oscuro y automático según el sistema.

## Stack técnico

- **Frontend**: Next.js (React)
- **Backend**: API propia en Node.js
- **Base de datos**: base de datos propia para persistir usuarios y progreso del álbum

## Capturas

![Panel general: progreso del álbum, distribución y avance por confederación](./images/dashboard.png)

![Vista de selección: figuritas de Ecuador con estado tengo/falta/duplicada](./images/album-equipo.png)

![Alta rápida de figuritas por código o nombre](./images/agregar-figuritas.png)

![Inicio de sesión](./images/login.png)

![Registro de cuenta nueva](./images/crear-cuenta.png)
