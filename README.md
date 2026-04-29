# 🎬 PromptForge v2.0

App profesional para generar prompts cinematográficos para modelos de video AI (Seedance, Kling, Veo, Sora, Runway, Hailuo).

## ✨ Novedades v2.0

- 🎭 **Dos perfiles** (H. Mateo Prio Sánchez / Paula Moneta) con datos separados
- 📁 **Proyectos en carpetas** y historial de prompts por perfil
- 🧠 **Memoria del perfil** que aprende de tus comentarios post-uso
- ✨ **Recomendación retroiluminada**: la IA analiza tu story y te sugiere config
- 💬 **Diálogos integrados** en el Step 1, vinculables a personajes
- 🔧 **Modo Brief técnico**: escribe instrucciones en vez de narrativa
- 🎬 **75+ movimientos de cámara** agrupados (incluyendo Vertigo, drone-flythrough, snorricam, bullet-time, etc)
- 💡 **55+ setups de iluminación** con imágenes de referencia (multi-select hasta 3)
- 🎨 **36 moods visuales** con imágenes de referencia (Wes Anderson, Kubrick, A24, etc)

---

## 🚀 Despliegue en Vercel (paso a paso)

### Paso 1: Subir a GitHub
1. Crea una cuenta en [GitHub](https://github.com) si no la tienes.
2. Crea un nuevo repositorio (privado o público).
3. Sube todos los archivos de esta carpeta al repo.

### Paso 2: Conseguir tu API key de Anthropic
1. Ve a [console.anthropic.com](https://console.anthropic.com).
2. Crea cuenta y añade saldo (mínimo $5).
3. Ve a **Settings → API Keys** y crea una nueva key.
4. Cópiala (empieza con `sk-ant-...`).

### Paso 3: Conectar a Vercel
1. Ve a [vercel.com](https://vercel.com) y entra con GitHub.
2. Click "Add New → Project".
3. Importa el repo de PromptForge.
4. **NO hagas deploy todavía** — antes:
   - Click en **"Environment Variables"**.
   - Añade: `ANTHROPIC_API_KEY` = `sk-ant-...` (tu key).
5. Ahora sí, click "Deploy". Espera ~2 min.

### Paso 4: Conectar Vercel KV (almacenamiento en la nube)
Este paso es opcional pero recomendado para sincronizar entre dispositivos. Sin esto, los datos se guardan solo en tu navegador.

1. En tu proyecto Vercel, ve a **Storage** (en la barra superior).
2. Click "Create Database" → selecciona **"KV (Redis)"**.
3. Dale un nombre cualquiera (ej: `promptforge-kv`).
4. Selecciona la región más cercana a ti.
5. Click "Create".
6. Una vez creada, click **"Connect Project"** y selecciona PromptForge.
7. Vercel te pedirá hacer un **redeploy automático** — acepta.
8. Listo. Ahora los proyectos y memoria sincronizan en la nube.

### Paso 5: Acceder a tu app
Vercel te dará una URL tipo `https://tu-proyecto.vercel.app`. Esa URL es **permanente** — siempre que actualices el código en GitHub, Vercel la redespliega automáticamente.

---

## 🎯 Cómo usar

1. **Selecciona perfil** (Mateo o Paula) al entrar.
2. **Crea un proyecto** (carpeta) desde el botón "Proyecto" en el header.
3. **Step 1 - Story**:
   - Elige modo: narrativa (cuenta lo que pasa) o brief (instrucciones técnicas).
   - Escribe la historia.
   - Pulsa **"✨ Pedir recomendación de IA"** — verás una tarjeta brillante con sugerencias.
   - Click "Aplicar recomendación" → todos los pasos se rellenan automáticamente.
   - Añade diálogos vinculándolos a personajes (si los has subido en Step 6).
4. **Steps 2-6**: ajusta o cambia lo que quieras manualmente.
5. **Step 7**: genera. El prompt se guarda automáticamente en el proyecto activo.
6. **Historial**: click en el botón "Historial" del header.
   - Ve todos tus prompts por proyecto.
   - Añade un comentario tras usarlo ("funcionó muy bien", "el lighting falló", etc).
   - Esos comentarios alimentan la **memoria del perfil** → futuros prompts se adaptan a tu estilo.

---

## 🔄 Iterar

Cada vez que pidas un cambio:
1. Yo edito el código.
2. Tú haces commit + push a GitHub (o lo subo yo si me das acceso).
3. Vercel redespliega automáticamente en ~30s.
4. Tu URL no cambia.

---

## 🛠 Estructura

```
api/
  claude.js       - Proxy a Anthropic API (oculta tu key)
  storage.js      - CRUD en Vercel KV
src/
  App.jsx         - Orquestador principal
  data.js         - Bases de datos (cámaras, luces, moods)
  api-client.js   - Llamadas a Claude + storage
  components/     - UI modular
public/           - Assets estáticos
```

---

## 💰 Costes estimados

- **Vercel**: GRATIS (Hobby tier es de sobra para 2 perfiles).
- **Vercel KV**: GRATIS hasta 30k requests/mes (miles de prompts).
- **Anthropic API**: ~$0.005 por prompt (con Sonnet). $5 te da ~1000 prompts.
- **Unsplash**: GRATIS (Source API sin key).

Total esperado: **~$5/mes** si haces uso intensivo.
