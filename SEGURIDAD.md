# Seguridad de Open Knowledge — Riesgos y cómo mitigarlos

## Situación actual (sin login)

Hoy tu página es **completamente pública**. Cualquiera que tenga el enlace puede:
- Ver todos los cursos y lecciones.
- Marcar lecciones como completadas (pero solo en su propio navegador).
- No hay forma de identificar quién es cada usuario.

Esto no es un problema grave si solo tú y unos amigos van a usar la página, pero hay dos riesgos principales:

### Riesgo 1: Pérdida de progreso
Sin cuenta de usuario, el progreso se guarda en `localStorage` del navegador. Se puede perder si:
- El usuario borra el historial o las cookies.
- Cambia de computadora o de navegador.
- Usa el modo incógnito.
- El navegador se actualiza y borra datos antiguos.

### Riesgo 2: Acceso no controlado al contenido
Cualquiera con el enlace puede ver todo. No hay forma de restringir ciertos cursos a ciertos usuarios.

---

## Qué se soluciona con Firebase Auth + Firestore

| Problema | Solución con Firebase |
|----------|----------------------|
| Pérdida de progreso | Se guarda en la nube, vinculado a la cuenta del usuario |
| No saber quién usa la página | Cada usuario tiene su propio perfil con email |
| Progreso privado | Solo el dueño de la cuenta ve su propio progreso |
| Acceso no deseado | Puedes requerir login para ver ciertos cursos |

### ¿El progreso se puede perder con Firebase?
Es muy difícil, pero puede pasar en estos casos:
- El usuario olvida su contraseña y no la recupera (puede usar "¿Olvidaste tu contraseña?").
- El proyecto de Firebase se borra accidentalmente (Firebase tiene copias de seguridad, pero es mejor no borrar el proyecto).
- Se excede el límite gratuito de Firebase (50,000 usuarios/mes, 1 GB de almacenamiento — suficiente para muchos amigos).

---

## Qué hace Decap CMS (solo para el administrador)

Decap CMS es el panel donde **tú** (el administrador) puedes agregar cursos. Solo tú puedes entrar allí, porque requiere login con Netlify Identity. Tus amigos estudiantes **no** tienen acceso al panel de administrador.

---

## Recomendaciones de seguridad para empezar

1. **Activa Firebase Auth** para que los usuarios se registren con email.
2. **No compartas claves privadas** de Firebase en repositorios públicos. Usa variables de entorno.
3. **Copia de seguridad:** Exporta periódicamente los datos de Firestore desde la consola de Firebase.
4. **Solo tú como admin:** No invites a nadie más como administrador de Netlify Identity a menos que confíes plenamente en esa persona.

---

## Resumen

| Nivel | Seguridad | Progreso | Recomendado para |
|-------|-----------|----------|------------------|
| Solo HTML (actual) | Bajo — cualquiera ve todo | Se pierde al borrar caché | Uso personal, prueba rápida |
| Con Firebase Auth | Medio — usuarios identificados | Se guarda en la nube | Tú y unos amigos |
| Con Firebase + Firestore | Medio-alto | Siempre disponible en la nube | Muchos usuarios, uso serio |
