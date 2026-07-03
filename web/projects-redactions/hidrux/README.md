# Hidrux

Plataforma IoT para automatizar y monitorear cultivos hidropónicos y de agricultura de precisión en tiempo real. Un microcontrolador ESP32 conectado a los sensores y actuadores del sistema hidráulico se comunica en vivo con un dashboard web, permitiendo supervisar el cultivo y ajustar su comportamiento sin estar físicamente frente al invernadero. Proyecto ganador del primer lugar en el concurso estatal del TecNM.

## Funcionalidades

- **Monitoreo en tiempo real**: temperatura, humedad, pH, luminosidad, radiación y conductividad eléctrica del agua, con estado de conexión del dispositivo visible en todo momento.
- **Sensores de nivel**: lectura del nivel superior e inferior del tanque de nutrientes, para evitar que el sistema opere en seco o se desborde.
- **Panel de control hidráulico y de servomotores**: activación remota de bombas y actuadores, con una secuencia principal que orquesta el ciclo de riego/dosificación completo.
- **Configuración fina de cada servomotor**: inclinación inicial y final, y milisegundos de espera por movimiento — control preciso del comportamiento físico de cada actuador desde el panel de configuración.
- **Historial de mediciones**: registro automático de cada lectura de sensores con marca de tiempo, para analizar tendencias y detectar anomalías después de que ocurren.
- **Cuentas de usuario**: registro e inicio de sesión, con rutas de dispositivos y configuración protegidas por token de sesión.

## Cómo funciona por dentro

El ESP32 publica las lecturas de sensores y el estado de los actuadores por WebSockets (Socket.io); el backend en Node.js las retransmite en vivo a todos los clientes conectados y, mediante una tarea programada (cron) cada hora, guarda una instantánea en la base de datos para alimentar el historial. Las rutas de dispositivos y configuración están protegidas con autenticación por JWT, y el servidor aplica cabeceras de seguridad HTTP (Helmet) sobre Express.

## Stack técnico

- **Firmware**: ESP32 (C++)
- **Comunicación en tiempo real**: WebSockets vía Socket.io
- **Backend**: Node.js, Express, JWT, Helmet, node-cron
- **Frontend**: Vue.js

## Capturas

![Dashboard: sensores en vivo, estado del dispositivo y paneles de control](./images/dashboard.png)

![Historial de mediciones registradas automáticamente](./images/historial-mediciones.png)

![Panel de configuración de servomotores](./images/config-servomotores.png)

![Edición de la configuración de un servomotor individual](./images/editar-servomotor.png)

![Inicio de sesión](./images/login.png)

![Registro de cuenta nueva](./images/crear-cuenta.png)
