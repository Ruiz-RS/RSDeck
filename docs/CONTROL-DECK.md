# Control Deck — Audio, Multimedia, OBS y Macros

[Volver a RSDeck](../README.md) · [Guía de usuario](GUIDE.md) · [Instalación](SETUP.md)

---

## 1. Mezclador de audio por aplicación y micrófono

- **Volumen individual por programa:** En Windows (CoreAudio) y Linux (`pactl` / PipeWire) puedes controlar y silenciar por separado el volumen de Spotify, Discord, tu navegador o juegos sin salir de pantalla completa.
- **Control de micrófono:** Botón táctil con indicador luminoso para silenciar o activar tu micrófono principal al instante.
- **Micrófono del teléfono por USB:** Convierte el micrófono del celular en una entrada de audio para tu PC a través de un cable de audio virtual (como VB-CABLE).

## 2. Integración con OBS Studio

1. En OBS Studio abre **Herramientas → Ajustes de servidor WebSocket** y activa el servidor (puerto `4455`).
2. Copia la contraseña en **RSDeck → General → OBS Studio**.
3. Añade los widgets de **OBS** para cambiar escenas con un toque, iniciar/detener transmisión o grabación y monitorear FPS y fotogramas perdidos.

## 3. Atajos, combinaciones de teclas y Trackpad

- **Lanzador y Macros:** Define accesos directos a programas, carpetas, URLs o secuencias de teclas en la pestaña **Atajos** del editor en PC. Por seguridad, el teléfono solo envía el identificador del atajo.
- **Confirmación de doble toque:** Activa la opción de confirmación en acciones sensibles (como apagar/suspender el equipo o cerrar procesos) para evitar toques accidentales.
- **Trackpad inalámbrico:** Controla el cursor del ratón, clic izquierdo/derecho, rueda de desplazamiento y gestos multitáctiles sobre un canal WebSocket dedicado de baja latencia.
