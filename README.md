# 🚀 Guía de Trabajo Rápido - Web CV Ancor González Carballo

Este proyecto está diseñado para que modificar, añadir contenido y desplegar tu CV sea **lo más cómodo, rápido y sin fricción posible**.

---

## ⚡ Flujo de Trabajo en 3 Pasos

### Paso 1: Ver tus cambios en vivo (Previsualización)
No necesitas servidores complejos. Tienes dos formas de ver la página en tu navegador:

- **Opción A (La más fácil):** Abre el archivo [index.html](file:///d:/repo-vault/Proyectos/Negocios/web-cv/index.html) haciendo doble clic en él o ejecutando en PowerShell:
  ```powershell
  Start-Process index.html
  ```
- **Opción B (Con recarga en vivo / VS Code):**
  Si usas VS Code, pulsa botón derecho sobre `index.html` y selecciona **Open with Live Server** (si tienes la extensión instalada).

---

### Paso 2: Actualizar Contenido (Proyectos, Estudios, Habilidades)

Tienes dos métodos según prefieras usar la terminal o editar código:

#### 🅰️ Método Asistente CLI (Sin tocar código JSON/HTML)
Abre la terminal en este proyecto y ejecuta:
```bash
npm start
```
Te saldrá un menú en pantalla:
- Pulsa `1` para **Añadir un proyecto** -> Responde a las preguntas (Título, descripción, tecnologías, links) y ¡listo!
- Pulsa `2` para **Añadir un estudio o certificación**.
- Pulsa `3` para **Añadir una habilidad**.
- Pulsa `4` para **Regenerar `index.html` + `cv.html`**.
- Pulsa `5` para **Editar los bloques del CV descargable** (periodo, rol y bullets de cada proyecto, resumen y logros destacados).

#### 🅱️ Método Edición Directa (`cv-data.json`)
Abre [cv-data.json](file:///d:/repo-vault/Proyectos/Negocios/web-cv/cv-data.json) en tu editor:
1. Añade o modifica los datos directamente en el JSON.
2. Regenera el HTML ejecutando:
   ```bash
   npm run build
   ```

---

## 📄 El CV Descargable (`cv.html`)

El portfolio y el CV son **dos documentos distintos** generados desde el mismo `cv-data.json`:

| Archivo | Para qué sirve |
|---------|----------------|
| `index.html` | Portfolio web (oscuro, con animaciones, tarjetas y enlaces). |
| `cv.html` | CV imprimible en PDF: una columna, texto seleccionable y compatible con ATS. |

El botón **"Descargar CV"** de la barra de navegación abre `cv.html` y lanza directamente el
diálogo de impresión (elige *"Guardar como PDF"*). El botón **"Ver CV"** abre el documento sin
imprimir, útil para revisarlo o copiar texto.

### Por qué el CV está separado del portfolio

Siguiendo las pautas actuales de selección de personal (ATS / recruited 2025-2026), el PDF del CV
aplica estas reglas, que el portfolio **no** cumple (ni debe cumplir):

| Regla | En `cv.html` | En `index.html` |
|-------|--------------|-----------------|
| Una sola columna (orden de lectura izquierda → derecha) | ✅ | ❌ (diseño en grid) |
| Encabezados estándar (Perfil, Habilidades, Proyectos, Formación, Certificaciones, Idiomas) | ✅ | ❌ (secciones de portfolio) |
| Sin iconos, gráficos, barras de nivel ni tablas | ✅ | ❌ |
| Datos de contacto en el cuerpo del documento (no en header/pie de página) | ✅ | ❌ |
| Viñetas con verbo de acción + tecnología + resultado medible | ✅ | ❌ (párrafos) |
| Tipografía 10-12 pt, márgenes ~1,2 cm, texto seleccionable | ✅ | n/a |
| 1-2 páginas | ✅ (2 páginas) | n/a |

### Estructura de `cv-data.json` para el CV

El bloque `personal` y el bloque `cv` alimentan el documento descargable:

```jsonc
{
  "personal": {
    "email": "...",
    "phone": "",                    // Añade tu teléfono: aparece en la línea de contacto
    "location": "Tenerife, Canarias (España)",
    "linkedin": "...",
    "github": "..."
  },
  "cv": {
    "headline": "Título profesional (una línea)",
    "summary": "Resumen para el portfolio web (opcional: usa `cvSummary` para el CV)",
    "cvSummary": "Resumen de 2-3 frases para el CV descargable",
    "highlights": ["Logro destacado 1", "Logro destacado 2"],
    "softSkills": ["Competencia 1", "Competencia 2"],
    "languages": [{ "name": "Español", "level": "Nativo" }],
    "otherProjects": "Párrafo con proyectos secundarios"
  }
}
```

Y en cada **proyecto** del array `projects`, estos campos son opcionales y solo afectan al CV:

```jsonc
{
  "title": "Nombre del proyecto",
  "cvDate": "2026",                 // Periodo (formato consistente: "2026" o "2025 - 2026")
  "cvRole": "Tu rol en el proyecto",
  "cvBullets": [                    // 3-4 bullets: verbo de acción + tecnología + resultado
    "Diseñé e implementé...",
    "Reduje ... de X a Y"
  ],
  "cvHide": false                   // true = el proyecto NO aparece en el CV
}
```

> **Consejo:** si un proyecto no tiene `cvBullets`, no aparece en el CV descargable (sí en el
> portfolio). Esto mantiene el PDF en 2 páginas sin recortar el portfolio.

### Comandos disponibles

```bash
npm start       # Menú interactivo para editar el CV
npm run build   # Regenera index.html + cv.html
npm run cv      # Regenera solo cv.html
```

---

### Paso 3: Personalizar Colores y Estilos (Opcional)

Todos los colores, fuentes y estilos generales están centralizados en las **Variables CSS** de la parte superior de [styles.css](file:///d:/repo-vault/Proyectos/Negocios/web-cv/styles.css):

```css
:root {
  --bg: #0a0e14;           /* Fondo principal */
  --bg-elev: #10151f;      /* Fondo de tarjetas */
  --text: #e9eef6;         /* Texto principal */
  --text-muted: #9aa7b8;   /* Texto secundario */
  --accent: #3b82f6;       /* Color de acento (azul) */
  --accent-strong: #2563eb;/* Botones primarios */
  --accent-soft: #7aa9f8;  /* Acento sobre fondo oscuro */
  --border: rgba(255,255,255,.08);
  --radius: 14px;          /* Radio de borde de tarjetas */
  --font-body: 'Inter', sans-serif;
  --font-display: 'Outfit', sans-serif;
}
```
Si cambias un color ahí, se actualizará automáticamente en todo el sitio web.

> **Nota de diseño:** el tema es oscuro y sobrio, con un único color de acento. Para coherencia visual, evita introducir degradados o sombras con color en componentes nuevos.

---

## 📤 Paso 4: Guardar y Publicar en GitHub / Web

Cuando termines tus cambios, ejecuta en la terminal para guardarlos en Git:

```bash
git add .
git commit -m "Actualización de contenido en CV"
```

## 📂 Estructura Simplificada del Proyecto

```text
web-cv/
├── cv-data.json       <-- ✏️ Edita aquí el contenido (datos, proyectos, estudios, bloque cv)
├── manage-cv.js       <-- ⚡ Asistente CLI y generador automático de HTML
├── index.html         <-- 🌐 Portfolio web generado (no hace falta editarlo a mano)
├── cv.html            <-- 📄 CV descargable generado (1 columna, compatible con ATS)
├── styles.css         <-- 🎨 Estilos, colores y diseño responsivo del portfolio
├── cv.css             <-- 🖨️ Estilos de impresión del CV (A4, 2 páginas)
├── scripts.js         <-- 🛠️ Menú hamburguesa, ScrollSpy y copiar email
└── README.md          <-- 📘 Esta guía de trabajo
```

---

## 📥 Publicar el CV en tu web (GitHub Pages)

Como `cv.html` es un archivo estático, puedes publicarlo tal cual:

1. Sube `cv.html` y `cv.css` a la raíz de tu repositorio de GitHub Pages.
2. El CV queda accesible en `https://tu-usuario.github.io/web-cv/cv.html`.
3. En `cv-data.json`, las URLs absolutas (LinkedIn, GitHub, emails) ya funcionan en el PDF.

> Si prefieres un enlace directo a `.pdf`, genera el PDF con Chrome (Imprimir → Guardar como PDF)
> y súbelo como `cv.pdf`; el enlace público queda en `https://tu-usuario.github.io/web-cv/cv.pdf`.
