# Política de Seguridad

Para reportar una vulnerabilidad de seguridad en **RSDeck**, utiliza el [reporte privado de vulnerabilidades de GitHub](https://github.com/Ruiz-RS/RSDeck/security/advisories/new).

Incluye en tu reporte:
- Versión afectada de **RSDeck** (agente de PC y app Android).
- Sistema operativo y modo de conexión (`USB`, `Wi-Fi` o `Tailscale`).
- Pasos exactos de reproducción e impacto potencial.
- **Nunca incluyas** llaves de emparejamiento, tokens personales, URLs privadas de calendario ni historiales de sesión.

## Modelo de seguridad de RSDeck

1. **Aislamiento de puertos y transporte cifrado:**
   - El panel de configuración escucha exclusivamente en la interfaz local `127.0.0.1:8765` con validación estricta de `Host` y `Origin` / `Sec-Fetch-Site` contra ataques CSRF y *DNS rebinding*.
   - El túnel USB (`adb reverse`) termina en un puerto efímero dedicado sobre HTTPS con certificado fijado (*certificate pinning*) y una llave aleatoria por instalación que solo el shell `adb` (permiso `android.permission.DUMP`) puede leer a través de `com.ruiz.rsdeck.usb`.
   - El puerto Wi-Fi opcional (`8766` por defecto) sirve **únicamente** la lista blanca de rutas del teléfono definida en `Lan.cs`, sobre TLS con certificado fijado SHA-256 y autenticación Bearer verificada en tiempo constante (`CryptographicOperations.FixedTimeEquals`).

2. **El teléfono envía identificadores, nunca comandos arbitrarios:**
   - Los atajos, macros, aplicaciones y acciones MQTT se definen en el ordenador; el teléfono solo solicita ejecutar un elemento por su `id`, y el agente verifica que el widget correspondiente esté activo en una página habilitada.
   - `AgentConfig.ToPublic()` filtra todas las credenciales, tokens, rutas locales y comandos antes de enviar la configuración visual al teléfono.

3. **No expongas el puerto local `127.0.0.1:8765` mediante proxies de red:**
   - El puerto local carece de contraseña por diseño porque solo procesos de tu propio usuario en esa máquina pueden alcanzarlo. Exponer `127.0.0.1:8765` mediante un proxy inverso en la red permitiría que terceros modifiquen tus ajustes. Para conectarte desde otro dispositivo, utiliza siempre el puerto Wi-Fi cifrado (`8766`) o Tailscale.
