# Guía de Contribución a RSDeck

Gracias por contribuir a **RSDeck**. Como el agente se ejecuta de forma continua en el ordenador del usuario y se comunica con teléfonos por USB y Wi-Fi, toda modificación debe respetar estrictamente el modelo de seguridad, privacidad y rendimiento del proyecto.

## Antes de enviar cambios

- **Correcciones puntuales** (errores, traducciones, validaciones faltantes): abre un *Pull Request* directamente describiendo el problema y la solución.
- **Nuevos widgets, integraciones o cambios en el protocolo PC ↔ Android**: abre primero un *Issue* explicando el caso de uso y qué permisos requiere.
- **Un cambio lógico por Pull Request:** mantén los cambios enfocados, limpios y acompañados de sus pruebas unitarias correspondientes.

## Reglas de arquitectura y seguridad

1. **Lista blanca de rutas Wi-Fi (`agent/RSDeck.Agent/Lan.cs`):**
   - El puerto Wi-Fi (`8766`) solo acepta rutas explícitamente listadas en `Lan.AllowedOverLan`, sobre TLS con certificado fijado y token válido. Los ajustes, pruebas de conexión y emparejamientos permanecen exclusivos de `127.0.0.1`.
2. **Identificadores en lugar de comandos:**
   - El teléfono nunca envía rutas de archivos, URLs arbitrarias ni comandos de consola; envía únicamente el `id` de un elemento configurado previamente en el PC.
3. **Permisos por widget activo:**
   - Toda acción que controle el ordenador debe validarse contra `Widgets(enabledPagesOnly: true)` y su opción específica de control (desactivada por defecto en funciones sensibles).
4. **Protección de secretos (`AgentConfig.ToPublic()`):**
   - Ningún token, contraseña, URL privada o comando debe salir en `ToPublic()` ni escribirse en `agent.log`.
5. **Ejecución segura de procesos:**
   - Usa siempre `ProcessStartInfo.ArgumentList` (nunca concatenación en shell) con tiempos límite (*timeouts*) y cancelación limpia.
6. **Seguridad DOM en el panel y editor:**
   - Construye nodos dinámicos con `textContent`; nunca insertes datos externos mediante `innerHTML`.
7. **Compatibilidad Android 5.0+ (API 21):**
   - El panel corre sobre Android System WebView (compatible desde Chromium 83+). Evita sintaxis moderna que rompa motores antiguos (`||=`, métodos privados `#`, bloques `static` en clases) y protege cualquier API de Android superior a 21 con comprobaciones `Build.VERSION.SDK_INT` (`./gradlew lintRelease` marca `NewApi` como error fatal).

## Cómo ejecutar las pruebas

```powershell
# 1. Pruebas unitarias del agente (.NET 10)
dotnet test agent/RSDeck.Agent.Tests/RSDeck.Agent.Tests.csproj -c Release

# 2. Compilación y análisis estático Android (API 21..35)
cd android
./gradlew lintRelease assembleRelease --no-daemon
```

Al contribuir aceptas que tu código se distribuya bajo la [Licencia MIT](LICENSE).
