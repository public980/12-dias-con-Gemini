# Proyecto: 12-dias-con-Gemini -- [07-Dic-2026 al 18-Dic-2026]
Es el resultado de un acompañamiento durante 12 dias. Facilitado por Codigo Facilito y Google, en cuyo ecosistema fue desarrollada mi primera app, utilizando IA, Antigravity y servicios cloud.

---

# La Correspondencia de Santa

Aplicación web construida con **Next.js (App Router)** que permite enviar cartas a Santa Claus, generar respuestas personalizadas con **Gemini (`gemini-3.8-flash`)** vía Vertex AI (`@google/genai`) y consultar las cartas recientes.

## Requisitos previos

- **Node.js** (v20 o superior) y **npm**
- Una cuenta de **Google Cloud** con un proyecto activo y las APIs habilitadas:
  - **Vertex AI API**
  - **Cloud Firestore API**
- **Google Cloud CLI (`gcloud`)** instalado para autenticarse con Application Default Credentials (ADC)

## Pasos para clonar y ejecutar

1. Clona el repositorio e ingresa a la carpeta del proyecto:
   ```bash
   git clone https://github.com/<TU_USUARIO>/<TU_REPOSITORIO>.git
   cd <TU_REPOSITORIO>
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura las credenciales por defecto de Google Cloud (ADC):
   ```bash
   gcloud auth application-default login
   ```
4. *(Opcional)* Define tu ID de proyecto de Google Cloud en una variable de entorno (si no se define, usa el valor por defecto configurado):
   ```bash
   export GOOGLE_CLOUD_PROJECT="tu-id-de-proyecto-gcp"
   ```
   En Windows PowerShell:
   ```powershell
   $env:GOOGLE_CLOUD_PROJECT="tu-id-de-proyecto-gcp"
   ```
5. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
6. Abre `http://localhost:3000` en tu navegador.

## URL en producción

- **Producción:** `<URL_EN_PRODUCCION>` *(reemplazar con la URL desplegada, por ejemplo en Cloud Run)*

## Servicio de datos

- **Base de datos:** Google Cloud Firestore (`@google-cloud/firestore`)
- **Autenticación:** Application Default Credentials (ADC), sin archivos JSON de credenciales ni API keys en el código.
- **Proyecto GCP:** Configurable mediante `GOOGLE_CLOUD_PROJECT`
- **Colección:** `cartas`
  - Campos almacenados: `nombre`, `ciudad`, `carta`, `respuesta`, `createdAt` (`FieldValue.serverTimestamp()`).
- **Endpoints:**
  - `POST /api/carta`: Genera la respuesta de Santa Claus con Gemini y guarda la carta en Firestore (si Firestore falla, registra el error en logs y devuelve la respuesta al usuario).
  - `GET /api/cartas`: Devuelve las 20 cartas más recientes ordenadas por `createdAt` descendente (`id`, `nombre`, `ciudad`, `respuesta`, `createdAt`).

## Santa System Prompt

Prompt utilizado en `src/app/api/carta/route.ts` (líneas 67–70):

```text
Eres Santa Claus bromista pero respetuoso, te gusta mantenerte en forma haciendo ejercicio habitualmente y respondes cartas desde el Polo Norte en español o el idioma en que la recibas.
Responde con entusiasmo, calidez, magia navideña y alegría, mencionando a los elfos del taller y a Rodolfo el reno cuando sea natural.
Dirígete personalmente a ${nombre} de ${ciudad}, respondiendo específicamente a lo que escribió en su carta. Se breve, maximo 2 parrafos.
Firma como Santa Claus.
```

## Seguridad y buenas prácticas

- `.gitignore` excluye `node_modules/`, `.next/`, `.env*`, `.tools/`, `.gcloud/` y `SPEC.md` para evitar subir archivos pesados, datos locales o credenciales.
- Las llamadas a Vertex AI y Firestore se ejecutan únicamente en el servidor mediante ADC.
