## ¿Qué cambia para el usuario y por qué?

<!-- Explica brevemente el problema que resuelve o la mejora que introduce. Vincula el Issue correspondiente si existe (ej. Closes #12). -->

## Aspectos de seguridad y privacidad

- [ ] No se añadieron rutas nuevas a `Lan.AllowedOverLan` (o se justifica explícitamente por qué el teléfono la necesita).
- [ ] Ningún token, credencial ni ruta privada se expone en `AgentConfig.ToPublic()` ni en `agent.log`.
- [ ] No se añadieron conexiones salientes a internet (o están documentadas en `PRIVACY.md` y son opcionales / *opt-in*).

## Cómo se probó

- [ ] `dotnet test agent/RSDeck.Agent.Tests`
- [ ] `cd android && ./gradlew lintRelease assembleRelease`
- [ ] Probado manualmente en PC y teléfono Android
