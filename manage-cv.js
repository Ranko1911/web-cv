const fs = require('fs');
const path = require('path');
const readline = require('readline');

const DATA_FILE = path.join(__dirname, 'cv-data.json');
const HTML_FILE = path.join(__dirname, 'index.html');
const CV_FILE = path.join(__dirname, 'cv.html');

// Carga los datos del JSON
function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    console.error(`Error: No se encontró el archivo ${DATA_FILE}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(raw);
}

// Guarda los datos en el JSON
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  console.log('✓ cv-data.json actualizado con éxito.');
}

// Genera el archivo index.html a partir de los datos
function buildHTML(data) {
  const studiesHTML = data.studies.map(s => `
        <div class="timeline-item">
          <div class="timeline-dot"><i class="${s.icon || 'fas fa-graduation-cap'}"></i></div>
          <div class="timeline-content">
            <span class="year">${escapeHTML(s.year)}</span>
            <h3>${escapeHTML(s.title)}</h3>
            <p class="institution">${escapeHTML(s.institution)}</p>
            ${s.details ? `<p class="details">${escapeHTML(s.details)}</p>` : ''}
          </div>
        </div>`).join('');

  const skillsHTML = data.skills.map(cat => `
        <div class="skill-card">
          <div class="skill-header">
            <i class="${cat.icon || 'fas fa-code'}"></i>
            <h3>${escapeHTML(cat.category)}</h3>
          </div>
          <div class="skill-tags">
            ${cat.tags.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join('\n            ')}
          </div>
        </div>`).join('');

  const projectsHTML = data.projects.map(p => {
    const techTags = (p.tech || []).map(t => `<span class="tech-tag">${escapeHTML(t)}</span>`).join('\n              ');
    let links = '';
    if (p.demoUrl) {
      links += `
              <a href="${escapeHTML(p.demoUrl)}" target="_blank" rel="noopener" class="btn-project">
                <i class="fas fa-external-link-alt"></i> Demo Web
              </a>`;
    }
    if (p.repoUrl) {
      links += `
              <a href="${escapeHTML(p.repoUrl)}" target="_blank" rel="noopener" class="btn-project btn-github">
                <i class="fab fa-github"></i> ${p.demoUrl ? 'Código' : 'Repositorio'}
              </a>`;
    }

    const featuredBadge = p.featured
      ? '<span class="project-badge"><i class="fas fa-star"></i> Destacado</span>'
      : '';

    return `
        <div class="project-card">
          <div class="project-header">
            ${featuredBadge}
            <h3>${escapeHTML(p.title)}</h3>
            <p>${escapeHTML(p.description)}</p>
          </div>
          <div class="project-meta">
            <div class="project-tech">
              ${techTags}
            </div>
            <div class="project-links">${links}
            </div>
          </div>
        </div>`;
  }).join('');

  const htmlContent = `<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHTML(data.personal.fullName)} | ${escapeHTML(data.personal.title)}</title>
  <meta name="description" content="Portfolio profesional de ${escapeHTML(data.personal.fullName)}, ${escapeHTML(data.personal.title)}.">
  <meta name="keywords" content="${escapeHTML(data.personal.name)}, Ingeniero Informatico, Desarrollador Full-Stack, Inteligencia Artificial, NLP, LLM, Python, FastAPI, Node.js, TypeScript, Angular, Next.js, .NET, Unity, Portfolio, CV">
  <meta name="author" content="${escapeHTML(data.personal.fullName)}">

  <!-- Open Graph / LinkedIn / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHTML(data.personal.fullName)} | ${escapeHTML(data.personal.title)}">
  <meta property="og:description" content="${escapeHTML(data.personal.title)}. Explora mis proyectos en IA, desarrollo web full-stack y automatización.">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="styles.css">
</head>

<body>
  <!-- Navbar -->
  <header id="header">
    <div class="scroll-progress" id="scroll-progress" aria-hidden="true"></div>
    <nav class="nav-container">
      <a href="#inicio" class="nav-logo">${escapeHTML(data.personal.logo || 'AG.')}</a>
      <button id="menu-toggle" class="menu-toggle" aria-label="Abrir menú de navegación">
        <i class="fas fa-bars"></i>
      </button>
      <ul id="nav-links" class="nav-links">
        <li><a href="#inicio" class="nav-link active">Inicio</a></li>
        <li><a href="#sobre-mi" class="nav-link">Sobre mí</a></li>
        <li><a href="#estudios" class="nav-link">Estudios</a></li>
        <li><a href="#habilidades" class="nav-link">Habilidades</a></li>
        <li><a href="#proyectos" class="nav-link">Proyectos</a></li>
        <li><a href="#contacto" class="nav-link">Contacto</a></li>
      </ul>
      <button id="download-cv" class="btn-nav" type="button" title="Guardar el CV en PDF">
        <i class="fas fa-file-arrow-down"></i> Descargar CV
      </button>
      <a href="cv.html" class="btn-nav btn-nav-cv" title="Ver el CV en el navegador">Ver CV</a>
    </nav>
  </header>

  <main>
    <!-- Hero -->
    <section id="inicio" class="hero">
      <div class="hero-content">
        <span class="hero-subtitle">${escapeHTML(data.personal.subtitle)}</span>
        <h1><span class="highlight">${escapeHTML(data.personal.name)}</span></h1>
        <p class="hero-tagline">${escapeHTML(data.personal.title)}</p>
        <div class="hero-buttons">
          <a href="#contacto" class="btn"><i class="fas fa-paper-plane"></i> Contáctame</a>
          <a href="#proyectos" class="btn btn-outline"><i class="fas fa-code"></i> Ver proyectos</a>
        </div>
        <div class="hero-links">
          <a href="${escapeHTML(data.personal.linkedin)}" target="_blank" rel="noopener"><i class="fab fa-linkedin"></i> LinkedIn</a>
          <a href="${escapeHTML(data.personal.github)}" target="_blank" rel="noopener"><i class="fab fa-github"></i> GitHub</a>
          <a href="mailto:${escapeHTML(data.personal.email)}"><i class="fas fa-envelope"></i> ${escapeHTML(data.personal.email)}</a>
        </div>
      </div>

      <aside class="hero-card" aria-label="Resumen del perfil">
        <div class="hero-card-head">
          <span class="hero-avatar" aria-hidden="true">${escapeHTML((data.personal.logo || 'AG.').replace('.', ''))}</span>
          <div>
            <p class="hero-card-name">${escapeHTML(data.personal.fullName)}</p>
            <p class="hero-card-role">Ingeniero Informático · Inteligencia Artificial</p>
          </div>
        </div>

        <dl class="hero-facts">
          <div class="hero-fact">
            <dt>Formación</dt>
            <dd>Máster en Inteligencia Artificial (UNIR) y Grado en Ingeniería Informática (ULL)</dd>
          </div>
          <div class="hero-fact">
            <dt>Especialidad</dt>
            <dd>IA aplicada, NLP y desarrollo de software full-stack</dd>
          </div>
          <div class="hero-fact">
            <dt>Stack principal</dt>
            <dd>TypeScript, Python, Node.js, .NET, SQL y Linux</dd>
          </div>
          <div class="hero-fact">
            <dt>Foco actual</dt>
            <dd>LLM locales, RAG, agentes y automatización de procesos</dd>
          </div>
        </dl>

        <p class="hero-card-foot">
          <span class="status-dot" aria-hidden="true"></span>
          Portfolio y CV actualizados en ${new Date().getFullYear()}
        </p>
      </aside>
    </section>

    <!-- Sobre mí -->
    <section id="sobre-mi" class="section">
      <div class="section-head">
        <span class="section-num">01</span>
        <div>
          <h2>Sobre mí</h2>
          <p>Quién soy y en qué trabajo.</p>
        </div>
      </div>
      <div class="about-card">
        <p>${data.personal.bio}</p>
      </div>
    </section>

    <!-- Estudios -->
    <section id="estudios" class="section">
      <div class="section-head">
        <span class="section-num">02</span>
        <div>
          <h2>Estudios y Certificaciones</h2>
          <p>Formación académica, Trabajo Fin de Máster y certificaciones.</p>
        </div>
      </div>
      <div class="timeline">${studiesHTML}
      </div>
    </section>

    <!-- Habilidades -->
    <section id="habilidades" class="section">
      <div class="section-head">
        <span class="section-num">03</span>
        <div>
          <h2>Habilidades Técnicas</h2>
          <p>Stack y herramientas de uso habitual en cada área.</p>
        </div>
      </div>
      <div class="skills-grid">${skillsHTML}
      </div>
    </section>

    <!-- Proyectos -->
    <section id="proyectos" class="section">
      <div class="section-head">
        <span class="section-num">04</span>
        <div>
          <h2>Proyectos Destacados</h2>
          <p>Software, productos propios y proyectos grupales.</p>
        </div>
      </div>
      <div class="projects-container">${projectsHTML}
      </div>
    </section>

    <!-- Contacto -->
    <section id="contacto" class="section">
      <div class="section-head">
        <span class="section-num">05</span>
        <div>
          <h2>Contacto</h2>
          <p>¿Tienes una oportunidad o un proyecto en mente? Escríbeme.</p>
        </div>
      </div>
      <div class="contact-card">
        <p>¿Tienes un proyecto en mente o te gustaría colaborar conmigo?</p>
        
        <div class="email-wrapper">
          <a href="mailto:${escapeHTML(data.personal.email)}" class="btn-email">
            <i class="fas fa-envelope"></i> ${escapeHTML(data.personal.email)}
          </a>
          <button id="copy-email-btn" class="btn-copy" data-email="${escapeHTML(data.personal.email)}" title="Copiar correo al portapapeles" aria-label="Copiar correo electrónico">
            <i class="fas fa-copy"></i> <span id="copy-text">Copiar</span>
          </button>
        </div>

        <div class="social-links-container">
          <p>O conecta conmigo en mis redes:</p>
          <ul class="socials">
            <li>
              <a href="${escapeHTML(data.personal.linkedin)}" target="_blank" rel="noopener">
                <i class="fab fa-linkedin"></i> LinkedIn
              </a>
            </li>
            <li>
              <a href="${escapeHTML(data.personal.github)}" target="_blank" rel="noopener">
                <i class="fab fa-github"></i> GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="footer-inner">
      <p>&copy; ${new Date().getFullYear()} ${escapeHTML(data.personal.fullName)}. Desarrollado con dedicación.</p>
      <a href="#inicio" class="to-top"><i class="fas fa-arrow-up"></i> Volver arriba</a>
    </div>
  </footer>

  <script src="scripts.js"></script>
</body>

</html>
`;

  fs.writeFileSync(HTML_FILE, htmlContent, 'utf8');
  console.log('⚡ index.html regenerado correctamente.');
}

// Normaliza una URL para mostrarla como texto plano legible en el CV
function plainURL(url) {
  if (!url) return '';
  return String(url)
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');
}

// Extrae el año inicial de un rango ("2025 - 2026" -> 2025) para ordenar
function startYear(dateStr) {
  const match = String(dateStr || '').match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
}

// Genera cv.html: documento de CV imprimible, una columna y compatible con ATS
function buildCVHTML(data) {
  const p = data.personal;
  const cv = data.cv || {};

  const contact = [
    p.email,
    p.phone,
    p.location,
    plainURL(p.linkedin),
    plainURL(p.github)
  ].filter(Boolean);

  // Proyectos con bullets propios para el CV, ordenados del más reciente al más antiguo
  const cvProjects = (data.projects || [])
    .filter(prj => (prj.cvBullets || []).length)
    .sort((a, b) => startYear(b.cvDate) - startYear(a.cvDate));

  const projectsHTML = cvProjects.map(prj => {
    const bullets = prj.cvBullets.map(b => `          <li>${escapeHTML(b)}</li>`).join('\n');
    const links = [prj.demoUrl, prj.repoUrl].filter(Boolean)
      .map(u => plainURL(u)).join(' · ');

    return `
        <article class="cv-item">
          <div class="cv-item-head">
            <div>
              <h3 class="cv-item-title">${escapeHTML(prj.title)}</h3>
              ${prj.cvRole ? `<p class="cv-item-role">${escapeHTML(prj.cvRole)}</p>` : ''}
            </div>
            ${prj.cvDate ? `<span class="cv-date">${escapeHTML(prj.cvDate)}</span>` : ''}
          </div>
          ${prj.tech && prj.tech.length ? `<p class="cv-tech"><strong>Tecnologías:</strong> ${escapeHTML(prj.tech.join(', '))}</p>` : ''}
          <ul class="cv-list">
${bullets}
          </ul>
          ${links ? `<p class="cv-links">${escapeHTML(links)}</p>` : ''}
        </article>`;
  }).join('');

  // Formación y certificaciones separadas (los ATS leen ambas como bloques propios)
  // "cvHide": true excluye el bloque del CV (por ejemplo, el TFM ya aparece como proyecto)
  const academic = (data.studies || []).filter(s => !s.cvHide && !/certificaci/i.test(s.title || ''));
  const certs = (data.studies || []).filter(s => !s.cvHide && /certificaci/i.test(s.title || ''));

  const studiesHTML = list => list.map(s => `
        <article class="cv-item">
          <div class="cv-item-head">
            <div>
              <h3 class="cv-item-title">${escapeHTML(s.title)}</h3>
              <p class="cv-org">${escapeHTML(s.institution)}</p>
            </div>
            <span class="cv-date">${escapeHTML(s.year)}</span>
          </div>
          ${(s.cvDetails || s.details) ? `<p class="cv-text">${escapeHTML(s.cvDetails || s.details)}</p>` : ''}
        </article>`).join('');

  const skillsHTML = (data.skills || []).map(cat => `
          <p class="cv-skill"><strong>${escapeHTML(cat.category)}:</strong> <span>${escapeHTML(cat.tags.join(', '))}</span></p>`).join('');

  const highlightsHTML = (cv.highlights || []).map(h => `          <li>${escapeHTML(h)}</li>`).join('\n');

  const languagesHTML = (cv.languages || [])
    .filter(l => l.name && l.level)
    .map(l => `<p class="cv-skill"><strong>${escapeHTML(l.name)}:</strong> <span>${escapeHTML(l.level)}</span></p>`)
    .join('\n          ');

  const htmlContent = `<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CV - ${escapeHTML(p.fullName)} | ${escapeHTML(p.title)}</title>
  <meta name="description" content="Curriculum vitae de ${escapeHTML(p.fullName)}, ${escapeHTML(p.title)}.">
  <meta name="author" content="${escapeHTML(p.fullName)}">
  <link rel="stylesheet" href="cv.css">
</head>

<body>
  <div class="cv-toolbar">
    <p>Elige "Guardar como PDF" como destino de impresión para descargar el CV.</p>
    <button class="cv-btn cv-btn-primary" type="button" onclick="window.print()">Descargar como PDF</button>
    <a class="cv-btn cv-btn-ghost" href="index.html">Volver al portfolio</a>
  </div>

  <main class="cv-sheet">
    <header class="cv-header">
      <h1 class="cv-name">${escapeHTML(p.fullName)}</h1>
      <p class="cv-headline">${escapeHTML(cv.headline || p.title)}</p>
      <p class="cv-contact">${contact.map(c => `<span>${escapeHTML(c)}</span>`).join('\n        ')}</p>
    </header>

    <section class="cv-section">
      <h2 class="cv-section-title">Perfil profesional</h2>
      <p class="cv-text">${escapeHTML(cv.cvSummary || cv.summary || p.bio)}</p>
    </section>

    ${(cv.highlights || []).length ? `
    <section class="cv-section">
      <h2 class="cv-section-title">Logros destacados</h2>
      <ul class="cv-list cv-list-compact">
${highlightsHTML}
      </ul>
    </section>` : ''}

    <section class="cv-section">
      <h2 class="cv-section-title">Habilidades técnicas</h2>
${skillsHTML}
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">Proyectos destacados</h2>
${projectsHTML}
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">Formación académica</h2>
${studiesHTML(academic)}
    </section>

    <section class="cv-section">
      <h2 class="cv-section-title">Certificaciones</h2>
      <ul class="cv-list">
${certs.map(c => `          <li>${escapeHTML(c.title)} - ${escapeHTML(c.institution)} (${escapeHTML(c.year)})</li>`).join('\n')}
      </ul>
    </section>

    ${languagesHTML ? `
    <section class="cv-section">
      <h2 class="cv-section-title">Idiomas</h2>
          ${languagesHTML}
    </section>` : ''}

    ${cv.otherProjects ? `
    <section class="cv-section">
      <h2 class="cv-section-title">Otros proyectos</h2>
      <p class="cv-text">${escapeHTML(cv.otherProjects)}</p>
    </section>` : ''}

    ${(cv.softSkills || []).length ? `
    <section class="cv-section">
      <h2 class="cv-section-title">Competencias</h2>
      <p class="cv-text">${escapeHTML((cv.softSkills || []).join(' · '))}</p>
    </section>` : ''}

  </main>

  <script>
    // Si se llega con ?print=1 (botón "Descargar CV" del portfolio), abre el diálogo directamente
    if (new URLSearchParams(window.location.search).get('print') === '1') {
      window.addEventListener('load', () => setTimeout(() => window.print(), 250));
    }
  </script>
</body>

</html>
`;

  fs.writeFileSync(CV_FILE, htmlContent, 'utf8');
  console.log('📄 cv.html regenerado correctamente.');
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Genera todos los artefactos (portfolio + CV descargable)
function buildAll(data) {
  buildHTML(data);
  buildCVHTML(data);
}

// Interfaz interactiva CLI
function ask(rl, question) {
  return new Promise(resolve => rl.question(question, answer => resolve(answer.trim())));
}

async function runCLI() {
  const data = loadData();
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  console.log('\n=======================================');
  console.log('🚀 GESTOR RÁPIDO DE CV - ANCOR GONZÁLEZ');
  console.log('=======================================');
  console.log('1. Añadir un nuevo proyecto');
  console.log('2. Añadir estudio / certificación');
  console.log('3. Añadir una habilidad técnica');
  console.log('4. Reconstruir index.html + cv.html ahora');
  console.log('5. Editar bloques del CV descargable (bullets, periodo, rol)');
  console.log('0. Salir');

  const option = await ask(rl, '\nElige una opción (0-5): ');

  if (option === '1') {
    console.log('\n--- AÑADIR NUEVO PROYECTO ---');
    const title = await ask(rl, 'Título del proyecto: ');
    const description = await ask(rl, 'Descripción corta: ');
    const techInput = await ask(rl, 'Tecnologías separadas por comas (ej: Node.js, Angular): ');
    const demoUrl = await ask(rl, 'URL de la Demo Web (opcional): ');
    const repoUrl = await ask(rl, 'URL del Repositorio GitHub (opcional): ');

    const tech = techInput ? techInput.split(',').map(t => t.trim()).filter(Boolean) : [];

    data.projects.unshift({ title, description, tech, demoUrl, repoUrl });
    saveData(data);
    buildAll(data);

  } else if (option === '2') {
    console.log('\n--- AÑADIR ESTUDIO / CERTIFICACIÓN ---');
    const year = await ask(rl, 'Año / Periodo (ej: 2026): ');
    const title = await ask(rl, 'Título del estudio / certificación: ');
    const institution = await ask(rl, 'Institución (ej: Universidad de La Laguna): ');
    const details = await ask(rl, 'Detalles adicionales (opcional): ');
    const icon = await ask(rl, 'Clase de icono FontAwesome (ej: fas fa-award): ') || 'fas fa-graduation-cap';

    data.studies.unshift({ year, title, institution, details, icon });
    saveData(data);
    buildAll(data);

  } else if (option === '3') {
    console.log('\n--- AÑADIR HABILIDAD TÉCNICA ---');
    console.log('Categorías existentes:');
    data.skills.forEach((s, idx) => console.log(` ${idx + 1}. ${s.category}`));
    console.log(` ${data.skills.length + 1}. Crear nueva categoría`);

    const catOpt = await ask(rl, 'Selecciona categoría: ');
    const catIdx = parseInt(catOpt) - 1;

    let targetCat;
    if (catIdx >= 0 && catIdx < data.skills.length) {
      targetCat = data.skills[catIdx];
    } else {
      const category = await ask(rl, 'Nombre de la nueva categoría: ');
      const icon = await ask(rl, 'Icono FontAwesome (ej: fas fa-code): ') || 'fas fa-code';
      targetCat = { category, icon, tags: [] };
      data.skills.push(targetCat);
    }

    const tagsInput = await ask(rl, 'Habilidades separadas por comas (ej: Docker, GraphQL): ');
    if (tagsInput) {
      const newTags = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
      targetCat.tags.push(...newTags);
    }

    saveData(data);
    buildAll(data);

  } else if (option === '4') {
    buildAll(data);
  } else if (option === '5') {
    console.log('\n--- EDITAR BLOQUES DEL CV DESCARGABLE ---');
    console.log('Proyectos con bullets de CV:');
    data.projects.forEach((prj, idx) => {
      const n = (prj.cvBullets || []).length;
      console.log(` ${idx + 1}. ${prj.title} [${n} bullet(s)]`);
    });

    const prjOpt = await ask(rl, 'Número de proyecto a editar (0 para salir): ');
    const prjIdx = parseInt(prjOpt) - 1;

    if (prjIdx >= 0 && prjIdx < data.projects.length) {
      const target = data.projects[prjIdx];
      const cvDate = await ask(rl, `Periodo (actual: ${target.cvDate || '—'}): `);
      const cvRole = await ask(rl, `Rol (actual: ${target.cvRole || '—'}): `);
      console.log('Bullets actuales (uno por línea, en blanco para dejar sin cambios):');
      (target.cvBullets || []).forEach((b, i) => console.log(`  ${i + 1}. ${b}`));

      const bulletsRaw = await ask(rl, 'Nuevos bullets separados por " | " (opcional): ');
      const summary = await ask(rl, 'Resumen profesional del CV (opcional): ');
      const highlightsRaw = await ask(rl, 'Logros destacados separados por " | " (opcional): ');

      if (cvDate) target.cvDate = cvDate;
      if (cvRole) target.cvRole = cvRole;
      if (bulletsRaw) {
        target.cvBullets = bulletsRaw.split('|').map(b => b.trim()).filter(Boolean);
      }
      if (summary) {
        data.cv = data.cv || {};
        data.cv.summary = summary.trim();
      }
      if (highlightsRaw) {
        data.cv = data.cv || {};
        data.cv.highlights = highlightsRaw.split('|').map(h => h.trim()).filter(Boolean);
      }

      saveData(data);
      buildAll(data);
    } else {
      console.log('Opción no válida. No se han guardado cambios.');
    }
  } else {
    console.log('¡Hasta luego!');
  }

  rl.close();
}

// Ejecución del script
const args = process.argv.slice(2);
if (args[0] === 'build') {
  const data = loadData();
  buildAll(data);
} else if (args[0] === 'cv') {
  const data = loadData();
  buildCVHTML(data);
} else {
  runCLI();
}
