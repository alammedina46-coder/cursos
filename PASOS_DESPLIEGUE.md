# Pasos para desplegar Open Knowledge (gratis y paso a paso)

Este documento te guía punto por punto para poner tu plataforma en línea, agregar login de usuarios, un panel de administrador y proteger el progreso de los estudiantes.

---

## Paso 1: Subir tu código a GitHub

### ¿Qué necesitas?
- Una cuenta en [github.com](https://github.com) (gratis)
- Git instalado en tu computadora (opcional, puedes subir archivos desde la web)

### Qué hacer:
1. Entra a github.com y crea una cuenta si no tienes.
2. Crea un repositorio nuevo llamado `open-knowledge`.
3. Sube todos los archivos de tu carpeta `cursos/` a ese repositorio.
   - Puedes arrastrar y soltar los archivos desde la página de GitHub.
   - O usar Git desde la terminal si lo sabes usar.

### Resultado:
Tu código estará en internet, respaldado, y listo para conectar a un servicio de hosting.

---

## Paso 2: Conectar tu repositorio a Netlify

### ¿Qué es Netlify?
Un servicio gratuito que publica tu página web en internet automáticamente.

### Qué hacer:
1. Entra a [netlify.com](https://netlify.com) y crea una cuenta gratis.
2. Haz clic en "Add new site" → "Import an existing project".
3. Elige "GitHub" y autoriza a Netlify para ver tus repositorios.
4. Selecciona tu repositorio `open-knowledge`.
5. En la configuración de build:
   - Base directory: deja en blanco (o pon `.` si te pide).
   - Build command: deja vacío.
   - Publish directory: pon `.` (punto, significa la carpeta raíz).
6. Haz clic en "Deploy site".

### Resultado:
Netlify te dará una dirección web tipo `open-knowledge.netlify.app`. Cada vez que subas cambios a GitHub, Netlify los publicará automáticamente.

---

## Paso 3: Agregar login de usuarios con Firebase

### ¿Por qué Firebase?
Permite que tus amigos se registren con email y contraseña (o con Google), sin que tú tengas que programar un servidor.

### Qué hacer:
1. Entra a [console.firebase.google.com](https://console.firebase.google.com) y crea un proyecto gratis.
2. En el menú izquierdo, ve a "Build" → "Authentication".
3. Activa "Email/Password" y, opcionalmente, "Google".
4. Ve a "Project settings" (el engranaje) → "General".
5. Copia la configuración de tu aplicación web (un bloque con `apiKey`, `authDomain`, etc.).
6. En tu proyecto, crea un archivo `firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO_ID",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};
```

7. Agrega este script en tu `index.html` ANTES de los otros scripts:

```html
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js"></script>
<script src="firebase-config.js"></script>
```

8. Inicializa Firebase en tu `app.js`:

```javascript
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
```

### Resultado:
Tus usuarios podrán crear cuenta y iniciar sesión. Su progreso no quedará solo en el navegador.

---

## Paso 4: Guardar el progreso en la nube (Firebase Firestore)

### El problema actual:
Hoy el progreso se guarda en `localStorage` del navegador. Si el usuario borra el caché, cambia de computadora o usa otro navegador, **pierde todo su progreso**.

### Qué hacer:
1. En Firebase Console, ve a "Build" → "Firestore Database".
2. Crea una base de datos en modo "prueba" (test mode) para empezar.
3. En tu `app.js`, reemplaza las funciones de `storage.js` por funciones que lean/escriban en Firestore:

```javascript
// Ejemplo: guardar progreso de una lección
async function guardarProgreso(cursoId, leccionArchivo, completada) {
  const user = auth.currentUser;
  if (!user) return;
  await db.collection("usuarios").doc(user.uid).collection("progreso").doc(cursoId + "_" + leccionArchivo).set({
    completada: completada,
    fecha: new Date()
  });
}

// Ejemplo: leer progreso
async function cargarProgreso(cursoId) {
  const user = auth.currentUser;
  if (!user) return {};
  const snapshot = await db.collection("usuarios").doc(user.uid).collection("progreso").where("cursoId", "==", cursoId).get();
  const progreso = {};
  snapshot.forEach(doc => { progreso[doc.id] = doc.data().completada; });
  return progreso;
}
```

### Resultado:
El progreso de cada usuario se guarda en la nube de Firebase. Puede cambiar de computadora, borrar el navegador, o usar el celular, y su progreso seguirá ahí.

---

## Paso 5: Instalar Decap CMS (panel de administrador)

### ¿Qué es Decap CMS?
Un panel de administración gratuito que te permite agregar cursos, lecciones y editar contenido desde una página web, sin tocar código. Todo se guarda como archivos en tu repositorio de GitHub.

### Requisitos en tu computadora:
- Cualquier computadora con navegador web (Chrome, Firefox, Edge, Safari).
- No necesitas instalar nada especial para usarlo. Solo para desarrollarlo necesitas un editor de texto (como VS Code o el Bloc de notas).

### Qué hacer:
1. En tu repositorio, crea una carpeta llamada `admin`.
2. Dentro de `admin`, crea un archivo `index.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Content Manager</title>
    <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
  </head>
  <body>
    <h1>Cargando panel de administración...</h1>
    <p>Si no carga, revisa la consola del navegador (F12).</p>
  </body>
</html>
```

3. Crea un archivo `admin/config.yml`:

```yaml
backend:
  name: git-gateway
  branch: main

media_folder: "assets/img"
public_folder: "/assets/img"

collections:
  - name: "cursos"
    label: "Cursos"
    folder: "docs"
    create: true
    slug: "{{cursoId}}"
    fields:
      - { label: "Título", name: "titulo", widget: "string" }
      - { label: "Facultad", name: "facultad", widget: "string" }
      - { label: "Nivel", name: "nivel", widget: "string" }
      - { label: "Descripción", name: "descripcion", widget: "text" }
      - { label: "Estado", name: "status", widget: "string", default: "draft" }
```

4. Sube la carpeta `admin/` a tu repositorio de GitHub.
5. En Netlify, ve a "Site settings" → "Identity" y activa Netlify Identity (para que solo tú puedas entrar al admin).
6. Invita tu correo como administrador.

### Resultado:
Tendrás una dirección tipo `open-knowledge.netlify.app/admin/` donde podrás iniciar sesión y agregar cursos nuevos sin programar.

---

## Paso 6: Dominio personalizado (opcional)

### Qué hacer:
1. Compra un dominio en cualquier registrador (ej: Namecheap, Google Domains, Cloudflare). Cuesta unos $10-15 por año.
2. En Netlify, ve a "Site settings" → "Domain management".
3. Agrega tu dominio y sigue las instrucciones para configurar los DNS.
4. Netlify te dará SSL (candado de seguridad) gratis automáticamente.

### Resultado:
Tu página estará en `tudominio.com` en lugar de `open-knowledge.netlify.app`.

---

## Resumen de costos (todos gratis)

| Servicio | Costo | Para qué |
|----------|-------|----------|
| GitHub | Gratis | Guardar tu código |
| Netlify | Gratis | Publicar tu página |
| Firebase | Gratis (hasta límites altos) | Login y progreso en la nube |
| Decap CMS | Gratis | Panel de administrador |
| Dominio custom | ~$10-15/año | Opcional, para verse más profesional |

---

## Próximos pasos después del despliegue

1. Prueba crear una cuenta de usuario y completar algunas lecciones.
2. Prueba entrar al panel de admin y agregar un curso de prueba.
3. Pide a un amigo que se registre y verifique que su progreso se guarda.
4. Agrega mensajes de bienvenida (ver archivo `MENSAJES_USUARIO.md`).
