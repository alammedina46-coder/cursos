# 🚀 Despliegue de Open Knowledge — Guía paso a paso (100% gratis)

Esta guía está escrita para alguien que nunca ha desplegado una página web. Cada paso dice exactamente qué hacer, dónde hacer clic y qué escribir. No necesitas saber programar.

---

## Antes de empezar: lo que vas a lograr

Al terminar estos 6 pasos tendrás:
1. Tu plataforma publicada en internet (dirección tipo `open-knowledge.netlify.app`)
2. Un sistema de login para que tus amigos se registren con email
3. El progreso de los estudiantes guardado en la nube (no se pierde al cambiar de computadora)
4. Un panel de administración donde tú puedes agregar cursos nuevos desde el navegador

---

## Requisitos previos

- Una computadora con internet
- Un navegador web (Chrome, Firefox, Edge o Safari)
- Una dirección de correo electrónico
- Todos los archivos de tu carpeta `cursos/` (ya los tienes)

---

## PASO 1: Crear tu cuenta en GitHub y subir tus archivos

**GitHub** es como un Dropbox para código. Es gratis y sirve para guardar tu proyecto y compartirlo con Netlify.

### Qué hacer:

1. Abre tu navegador y entra a **github.com**
2. Haz clic en **"Sign up"** (registro)
3. Completa el formulario con tu correo electrónico, crea una contraseña y un nombre de usuario
4. Verifica tu correo electrónico cuando GitHub te envíe el mensaje de confirmación
5. Una vez dentro, haz clic en el botón **"+"** (arriba a la derecha) → **"New repository"**
6. En **"Repository name"** escribe: `open-knowledge`
7. Deja la opción **"Public"** seleccionada (no puede ser privado en el plan gratis de Netlify)
8. NO marques las opciones de "Add a README file" ni "Add .gitignore" (deja todo vacío)
9. Haz clic en el botón verde **"Create repository"**
10. Ahora verás una página con instrucciones. Busca la sección que dice **"...or create a new repository on the command line"** o **"...or upload an existing file"**
11. Haz clic en **"uploading an existing file"** (o arrastra y suelta directamente los archivos)
12. Arrastra **todos los archivos** de tu carpeta `cursos/` a esa zona de subida
    - Incluye: `index.html`, `courses.js`, `cursos-l0.js`, `cursos-l1-l4.js`, la carpeta `assets/`, la carpeta `cursos-l0/`, la carpeta `cursos-l1-l4/`, la carpeta `docs/`, la carpeta `programacion/`, etc.
13. Cuando termine de subir todos los archivos, escribe en el cuadro de texto: `"Subida inicial del proyecto Open Knowledge"`
14. Haz clic en el botón verde **"Commit changes"**

### ✅ Resultado:
Tu código ya está en internet en una dirección como `github.com/TU-USUARIO/open-knowledge`

---

## PASO 2: Publicar tu página en Netlify (gratis)

**Netlify** toma tu código de GitHub y lo pone en una dirección web pública automáticamente.

### Qué hacer:

1. Entra a **netlify.com**
2. Haz clic en **"Sign up"** y regístrate con tu correo electrónico (puedes usar el mismo de GitHub)
3. Una vez dentro del panel, busca el botón **"Add new site"** → **"Import an existing project"**
4. Elige **"GitHub"** como proveedor
5. Netlify te pedirá autorización. Haz clic en **"Install Netlify GitHub App"** → selecciona tu repositorio `open-knowledge` → **"Authorize"**
6. En la lista de repositorios, selecciona `open-knowledge`
7. En la pantalla de configuración de construcción (Build settings):
   - **Base directory:** déjalo en blanco
   - **Build command:** déjalo vacío
   - **Publish directory:** escribe un solo punto: `.`
8. Haz clic en **"Deploy site"**
9. Espera unos minutos. Verás una barra de progreso. Cuando termine, verás una dirección tipo `open-knowledge-123456.netlify.app`
10. Haz clic en esa dirección para abrir tu página publicada

### ✅ Resultado:
Tu plataforma está en línea. Cualquiera con el enlace puede ver los cursos.

**Nota importante:** Cada vez que subas cambios a GitHub, Netlify los publicará automáticamente en unos minutos.

---

## PASO 3: Agregar login de usuarios con Firebase (gratis)

**Firebase** es un servicio de Google que permite que tus amigos se registren con email y contraseña, sin que tú tengas que programar un servidor.

### Qué hacer:

1. Entra a **console.firebase.google.com**
2. Haz clic en **"Agregar proyecto"** (o "Create a project")
3. Escribe un nombre para el proyecto, por ejemplo: `open-knowledge-tus-amigos`
4. Desactiva la opción de Google Analytics (dijale "No" para no complicar)
5. Haz clic en **"Crear proyecto"** y espera a que termine
6. Cuando termine, haz clic en **"Continuar"**
7. En el menú izquierdo, busca la sección **"Build"** y haz clic en **"Authentication"**
8. Haz clic en **"Comenzar"** (Get started)
9. En la pestaña **"Sign-in method"**, busca **"Correo electrónico/contraseña"** y haz clic en el lápiz para editar
10. Activa el interruptor **"Habilitar"** y haz clic en **"Guardar"**
11. Opcional: también puedes activar **"Google"** si quieres que tus amigos puedan entrar con su cuenta de Google sin contraseña
12. Ahora ve a la rueda dentada ⚙️ (arriba a la izquierda, junto a "Project Overview") → **"Configuración del proyecto"**
13. En la pestaña **"General"**, baja hasta la sección **"Tus aplicaciones"**
14. Haz clic en el icono de `</>` (aplicación web)
15. Escribe un nombre para la app, por ejemplo: `open-knowledge-web`, y haz clic en **"Registrar aplicación"**
16. Verás un bloque de código con una variable `firebaseConfig`. **Copia ese bloque completo** (lo necesitas en el siguiente paso)

### ✅ Resultado:
Firebase está listo para aceptar usuarios registrados en tu plataforma.

---

## PASO 4: Conectar Firebase a tu página web

### Qué hacer:

1. En tu computadora, dentro de la carpeta `cursos/`, crea un nuevo archivo llamado `firebase-config.js`
2. Pega este contenido (REEMPLAZA los valores con los que copiaste de Firebase en el paso 3):

```javascript
const firebaseConfig = {
  apiKey: "TU_API_KEY_AQUÍ",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO_ID",
  storageBucket: "TU_PROYECTO.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};
```

3. Guarda el archivo
4. Abre tu archivo `index.html` y busca la línea que dice `<script src="assets/js/components/app.js"></script>`
5. Justo ANTES de esa línea, agrega estos scripts:

```html
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore-compat.js"></script>
<script src="firebase-config.js"></script>
```

6. Guarda `index.html`
7. Sube ambos archivos (`firebase-config.js` y `index.html` modificado) a tu repositorio de GitHub (arrástralos como hiciste en el Paso 1)

### ✅ Resultado:
Tu página ahora puede conectar con Firebase para autenticar usuarios.

---

## PASO 5: Guardar el progreso en la nube con Firebase Firestore

Hoy el progreso se guarda solo en el navegador (`localStorage`). Si un estudiante cambia de computadora, pierde todo. Con Firestore se guarda en la nube.

### Qué hacer:

1. En **Firebase Console**, en el menú izquierdo, ve a **"Build"** → **"Firestore Database"**
2. Haz clic en **"Crear base de datos"**
3. Selecciona **"Iniciar en modo de prueba"** (test mode) y haz clic en **"Siguiente"**
4. Elige una ubicación cercana a ti (por ejemplo, "nam5" o cualquier otra) y haz clic en **"Habilitar"**
5. Espera a que se cree la base de datos

### Cómo guardar y leer el progreso:

Ahora necesitas modificar tu archivo `app.js` para que use Firestore en lugar de `localStorage`. Aquí tienes el código concreto para reemplazar:

**En `storage.js`, reemplaza las funciones de guardar y leer por estas:**

```javascript
// Guardar progreso de una lección en Firestore
async function guardarProgreso(cursoId, leccionArchivo, completada) {
  const user = auth.currentUser;
  if (!user) return;
  await db.collection("usuarios").doc(user.uid).collection("progreso")
    .doc(cursoId + "_" + leccionArchivo).set({
      completada: completada,
      fecha: new Date()
    });
}

// Leer progreso de un curso desde Firestore
async function cargarProgreso(cursoId) {
  const user = auth.currentUser;
  if (!user) return {};
  const snapshot = await db.collection("usuarios").doc(user.uid)
    .collection("progreso").where("cursoId", "==", cursoId).get();
  const progreso = {};
  snapshot.forEach(doc => { progreso[doc.id] = doc.data().completada; });
  return progreso;
}
```

**En `app.js`, inicializa Firebase al principio:**

```javascript
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
```

8. Sube los archivos modificados a GitHub y Netlify los publicará automáticamente

### ✅ Resultado:
El progreso de cada estudiante se guarda en la nube. Puede cambiar de computadora, borrar el navegador o usar el celular, y su progreso seguirá ahí.

---

## PASO 6: Instalar Decap CMS (panel de administrador)

**Decap CMS** es una página donde tú (el administrador) puedes agregar cursos nuevos, editarlos y publicarlos sin tocar código. Todo se guarda como archivos en GitHub.

### Qué hacer:

1. En tu carpeta `cursos/`, crea una carpeta llamada `admin`
2. Dentro de `admin`, crea un archivo llamado `index.html` con este contenido:

```html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Open Knowledge - Panel de Administración</title>
    <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
  </head>
  <body>
    <p>Cargando panel de administración...</p>
    <p>Si no carga en pocos segundos, presiona F12 y revisa la consola del navegador.</p>
  </body>
</html>
```

3. Dentro de `admin`, crea un archivo llamado `config.yml` con este contenido:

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
      - { label: "Subtítulo", name: "subtitulo", widget: "string" }
      - { label: "Descripción", name: "descripcion", widget: "text" }
      - { label: "Facultad", name: "facultad", widget: "string" }
      - { label: "Nivel", name: "nivel", widget: "string" }
      - { label: "Curso ID", name: "cursoId", widget: "string" }
      - { label: "Estado", name: "status", widget: "string", default: "draft" }
      - { label: "Versión", name: "version", widget: "string", default: "1.0.0" }
```

4. Sube la carpeta `admin/` completa a tu repositorio de GitHub
5. En Netlify, ve a **"Site settings"** → **"Identity"** → **"Enable Identity"**
6. Después de activarlo, haz clic en **"Invite users"** y escribe tu propio correo electrónico
7. Revisa tu correo, acepta la invitación y crea tu contraseña de administrador

### ✅ Resultado:
Ahora tienes una dirección tipo `open-knowledge.netlify.app/admin/` donde puedes iniciar sesión y agregar cursos nuevos desde el navegador, sin programar.

---

## PASO 7: Dominio personalizado (opcional)

Si quieres que tu página se vea más profesional (por ejemplo, `tudominio.com` en lugar de `open-knowledge.netlify.app`):

1. Compra un dominio en cualquier registrador (cuesta unos $10-15 por año)
2. En Netlify, ve a **"Site settings"** → **"Domain management"**
3. Agrega tu dominio y sigue las instrucciones para configurar los DNS
4. Netlify te dará el candado de seguridad (SSL) gratis automáticamente

---

## ✅ Resumen de costos (todos gratis excepto el dominio opcional)

| Servicio | Costo | Para qué |
|----------|-------|----------|
| GitHub | Gratis | Guardar tu código |
| Netlify | Gratis | Publicar tu página |
| Firebase | Gratis (hasta límites muy altos) | Login y progreso en la nube |
| Decap CMS | Gratis | Panel de administrador |
| Dominio custom | ~$10-15/año | Opcional |

---

## Próximos pasos después del despliegue

1. Prueba crear una cuenta de usuario y completar algunas lecciones
2. Prueba entrar al panel de admin (`/admin/`) y agregar un curso de prueba
3. Pide a un amigo que se registre y verifica que su progreso se guarda al cambiar de navegador
4. Agrega los mensajes de bienvenida (ver archivo `MENSAJES_USUARIO.md`)

---
