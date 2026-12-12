# Guía de Usuario — RSDeck

[Volver a RSDeck](../README.md) · [Instalación y conexiones](SETUP.md) · [Apariencia](APPEARANCE.md) · [Control Deck](CONTROL-DECK.md)

---

## 1. El editor visual (`12 × 6`)

Abre `http://127.0.0.1:8765` en tu navegador. En la sección **Páginas** encontrarás el lienzo interactivo:
- **Cuadrícula `12 × 6`:** Arrastra cualquier widget desde el catálogo para colocarlo, muévelo libremente o estira sus esquinas para redimensionarlo.
- **Vista previa en vivo:** Activa el modo **En vivo** sobre el lienzo para previsualizar tus cambios con datos reales de tu ordenador antes de pulsar **Guardar**.
- **Orientación horizontal y vertical:** Puedes diseñar páginas apaisadas (escritorio) o verticales, o dejar que sigan el giro físico del teléfono.
- **Smart Stack (Pila inteligente):** Arrastra un widget encima de otro o añade el widget *Smart Stack* para agrupar hasta **12 widgets** en una misma casilla, deslizables con el dedo o con rotación automática.

---

## 2. Navegación en el teléfono

- **Deslizar a izquierda / derecha** o tocar los puntos inferiores para cambiar de página.
- **Teclas físicas de volumen:** Pasan a la página anterior o siguiente (se invierten automáticamente si giras el teléfono 180°). Puedes desactivarlo en *General → Pantalla*.
- **Vista general de páginas y ordenadores:** Mantén pulsada una zona vacía o toca el punto de la página actual para ver todas tus páginas y cambiar con un toque entre varios ordenadores emparejados.
- **Zoom en cámaras:** Toca cualquier widget de cámara activa (o pantalla compartida) para ampliarlo a pantalla completa; vuelve a tocarlo o pulsa *Atrás* para regresar a la cuadrícula.

---

## 3. Categorías de los 162 Widgets y 33 Plantillas

| Grupo | Widgets destacados |
|---|---|
| **Sistema y Hardware** | Estadísticas de CPU/GPU/RAM/Swap, medidores circulares, gráficos en tiempo real, temperatura y potencia por núcleo, discos, velocidad de red, ping, baterías Bluetooth y lista de procesos |
| **Agentes y Cuotas de IA** | Sesiones en vivo y aprobaciones táctiles para Claude Code, Codex, OpenCode, Cursor, Antigravity, Pi, Gentle Shell, WorkBuddy, Cline y Hermes; anillos de cuota y ritmo de gasto; métricas de `llama-swap` |
| **Control Deck y Multimedia** | Reproduciendo ahora (sistema, Spotify, Plex, Jellyfin), letras sincronizadas, analizador de espectro, radio por internet, mezclador de volumen por app, micrófono, escenas de OBS Studio, atajos, macros y trackpad táctil |
| **Productividad y Comunicación** | Relojes analógicos/digitales/mundiales, clima y calidad del aire, calendario, temporizador, cronómetro, Pomodoro, notas, listas de verificación, Discord, Slack, correo IMAP, Trello, Gitea y estrellas/PRs de GitHub |
| **Domótica e Impresión 3D** | Controles y voz de Home Assistant, botones/interruptores/deslizadores MQTT, cámaras IP (RTSP/HTTP vía `ffmpeg`), impresoras Bambu Lab, Klipper (Moonraker) y OctoPrint, estado de sitios web y valores por Webhook |

---

## 4. Reglas automáticas y modo nocturno

En la pestaña **Reglas** puedes hacer que RSDeck reaccione automáticamente a lo que ocurre en tu PC:
- Cambiar a la página de **OBS / Streaming** cuando abres OBS Studio o un juego.
- Cambiar a la página de **Sesiones de IA** cuando un agente solicita confirmación o termina una tarea.
- Mostrar una alerta o abrir la página de **Sistema** si la temperatura de CPU/GPU supera un umbral.
- Activar la **Pantalla nocturna / AOD** con reloj tenue cuando te alejas del ordenador o cuando el sensor de luz ambiental del teléfono detecta oscuridad (despertando con solo pasar la mano frente al sensor de proximidad).

---

## 5. Webhooks locales y en red

En la pestaña **Webhooks** encontrarás ejemplos listos para `curl` y PowerShell:
- **`POST /api/push/<clave>`**: Actualiza un valor persistente que puedes mostrar en widgets de *Valor enviado* o evaluar en reglas automáticas.
- **`POST /api/notify`**: Muestra una notificación emergente en el panel con sonido opcional y la registra en el widget de *Notificaciones*.
- **`POST /api/goto/<pagina>`**: Cambia el panel a una página específica desde tus propios scripts o automatizaciones.
