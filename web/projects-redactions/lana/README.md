# Lana

**Control financiero real, no una hoja de cálculo disfrazada de app.**

## El problema

Las apps de finanzas personales suelen caer en uno de dos extremos: o son tan simples que solo te dicen cuánto gastaste —dejándote a ti hacer las cuentas de qué hacer con esa información—, o son tan complejas que terminan abandonadas en la segunda semana, igual que la hoja de cálculo que prometían reemplazar. Ninguna de las dos resuelve el problema real: saber, todos los días y sin fricción, si vas bien.

Lana nace de esa frustración. Es una app nativa de iOS que construí para responder una sola pregunta cada vez que la abro: *¿cómo va mi dinero, y qué necesito hacer hoy al respecto?* No es un registro pasivo de transacciones — es un sistema que piensa contigo.

## La experiencia de usarla

Abres Lana y lo primero que ves es tu **Resumen**: saldo total, cuánto llevas ganado y gastado en el mes, y tu racha de días activos —el mismo mecanismo que hace que no falles un solo día en tus apps de hábitos, aplicado a tus finanzas—. Debajo, los presupuestos que están a punto de salirse de control, con una barra de progreso que no necesita explicación.

Registrar un gasto toma segundos: un teclado numérico grande, categorías con ícono que reconoces de un vistazo, la cuenta correcta preseleccionada. Nada de formularios de diez campos. La fricción es el enemigo número uno de cualquier hábito financiero, y cada pantalla de Lana está diseñada para eliminarla.

Tus **Transacciones** se agrupan por día con el neto ya calculado. Tus **Cuentas** —efectivo, tarjetas— se consolidan en un solo patrimonio neto, sin que tengas que sumar nada tú. Todo lo que en una hoja de cálculo te tomaría fórmulas y mantenimiento, aquí simplemente está.

## La inteligencia detrás de la interfaz

Aquí es donde Lana deja de ser una libreta de gastos bonita y se convierte en una herramienta de verdad:

- **Estrategias reales de pago de deudas.** No solo lista lo que debes: calcula tu interés mensual, proyecta el interés total y te deja elegir entre **Bola de nieve** (atacar primero la deuda más pequeña, para ganar momentum) o **Avalancha** (atacar primero la de mayor tasa, para pagar menos interés en total) — dos metodologías financieras reconocidas, no una simplificación.
- **Metas con matemática incluida.** Cada meta de ahorro —desde un fondo de emergencia hasta un viaje— muestra automáticamente cuánto necesitas aportar cada mes para llegar a tiempo. La app hace la división; tú solo decides si te comprometes.
- **Reportes que interpretan, no solo grafican.** Ingresos vs. gastos, tendencia de saldo, distribución por categoría — y una sección de **Perspectivas** que traduce esos números en frases accionables como *"ahorraste 94% de tus ingresos este período"*. Tu tasa de ahorro, tu gasto diario promedio y tu categoría más costosa están siempre a un vistazo, sin que tengas que interpretarlos tú mismo.

Traducir metodología financiera real a una interfaz que se siente simple es el trabajo difícil de este proyecto — y es, a propósito, la parte que más disfruté construir.

## El cuidado en el detalle

Lana está construida nativa para iOS con **SwiftUI**, en modo oscuro desde el primer diseño, no como un tema opcional. El sistema de color es semántico —verde para lo que suma, rojo para lo que resta— y consistente en cada pantalla, desde los anillos de progreso de las metas hasta las barras de los presupuestos. Cada flujo, empezando por el de registrar una transacción, está pensado para usarse con una sola mano, en los tres segundos que tienes de atención antes de guardar el teléfono.

## Stack técnico

- **Lenguaje / UI**: Swift + SwiftUI
- **Persistencia**: SwiftData
- **Arquitectura**: MVVM

## Capturas

![Resumen: saldo, racha diaria y presupuestos a vigilar de un vistazo](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.36.11.png)

![Cuentas: patrimonio neto consolidado entre efectivo y tarjetas](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.37.08.png)

![Deudas: estrategias Bola de nieve y Avalancha con interés proyectado](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.37.23.png)

![Reportes: ingresos vs. gastos y tendencia de saldo en el tiempo](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.37.34.png)

![Reportes: gasto por categoría, métricas clave y Perspectivas generadas](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.37.38.png)

![Transacciones agrupadas por día con el neto ya calculado](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.37.48.png)

![Presupuestos por categoría con cadencia y disponible restante](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.38.00.png)

![Metas de ahorro con aportación mensual calculada automáticamente](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.38.04.png)

![Registrar un gasto en segundos: teclado numérico y categorías a un toque](./images/Simulator%20Screenshot%20-%20iPhone%2017%20Pro%20-%202026-07-03%20at%2011.38.18.png)

## Por qué importa

Lana no es un ejercicio de CRUD con una capa bonita encima. Es la prueba de cómo abordo un producto de principio a fin: entender el problema real detrás de una necesidad cotidiana, modelar lógica de dominio no trivial —finanzas, en este caso—, y traducirla en una interfaz nativa que se siente simple aunque no lo sea por dentro. Diseño, ingeniería y criterio de producto, en una sola persona.
