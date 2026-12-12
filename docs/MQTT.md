# Integración MQTT — RSDeck

[Volver a RSDeck](../README.md) · [Guía de usuario](GUIDE.md)

## Suscripciones y acciones seguras
1. En **RSDeck → General → MQTT**, activa **Conectar a un broker MQTT** e introduce el host, puerto, TLS opcional y credenciales.
2. **Suscripciones:** Asigna cualquier tópico (con soporte de comodines + y # y extracción de campos JSON como sensor.temp) a una clave de valor para mostrarla en widgets o activar reglas automáticas.
3. **Acciones:** Define botones, interruptores o deslizadores en tu PC. El teléfono nunca recibe las credenciales ni los tópicos del broker: solo envía el id de la acción autorizada.
