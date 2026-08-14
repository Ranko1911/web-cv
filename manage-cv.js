const fs = require('fs');
const path = require('path');
const readline = require('readline');

const DATA_FILE = path.join(__dirname, 'cv-data.json');
const HTML_FILE = path.join(__dirname, 'index.html');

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

    return `
        <div class="project-card">
          <div class="project-header">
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
  <meta name="keywords" content="${escapeHTML(data.personal.name)}, Ingeniero Informatico, Desarrollador Web, IA, Node.js, Angular, Python, Unity, Portfolio, CV">
  <meta name="author" content="${escapeHTML(data.personal.fullName)}">

  <!-- Open Graph / LinkedIn / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHTML(data.personal.fullName)} | Ingeniero Informático">
  <meta property="og:description" content="${escapeHTML(data.personal.title)}. Explora mis proyectos en IA, web y videojuegos.">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
  <link rel="stylesheet" href="styles.css">
</head>

<body>
  <!-- Navbar -->
  <header id="header">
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
    </nav>
  </header>

  <main>
    <!-- Hero -->
    <section id="inicio" class="hero">
      <div class="hero-content">
        <span class="hero-subtitle">${escapeHTML(data.personal.subtitle)}</span>
        <h1>Hola, soy <span class="highlight">${escapeHTML(data.personal.name)}</span></h1>
        <p class="hero-tagline">${escapeHTML(data.personal.title)}</p>
        <div class="hero-buttons">
          <a href="#contacto" class="btn"><i class="fas fa-paper-plane"></i> Contáctame</a>
          <a href="#proyectos" class="btn btn-outline"><i class="fas fa-code"></i> Ver Proyectos</a>
        </div>
      </div>
    </section>

    <!-- Sobre mí -->
    <section id="sobre-mi" class="section">
      <h2>Sobre mí</h2>
      <div class="about-card">
        <p>${data.personal.bio}</p>
      </div>
    </section>

    <!-- Estudios -->
    <section id="estudios" class="section">
      <h2>Estudios y Certificaciones</h2>
      <div class="timeline">${studiesHTML}
      </div>
    </section>

    <!-- Habilidades -->
    <section id="habilidades" class="section">
      <h2>Habilidades Técnicas</h2>
      <div class="skills-grid">${skillsHTML}
      </div>
    </section>

    <!-- Proyectos -->
    <section id="proyectos" class="section">
      <h2>Proyectos Destacados</h2>
      <div class="projects-container">${projectsHTML}
      </div>
    </section>

    <!-- Contacto -->
    <section id="contacto" class="section">
      <h2>Contacto</h2>
      <div class="contact-card">
        <p>¿Tienes un proyecto en mente o te gustaría colaborar conmigo?</p>
        
        <div class="email-wrapper">
          <a href="mailto:${escapeHTML(data.personal.email)}" class="btn-email">
            <i class="fas fa-envelope"></i> ${escapeHTML(data.personal.email)}
          </a>
          <button id="copy-email-btn" class="btn-copy" title="Copiar correo al portapapeles" aria-label="Copiar correo electrónico">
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
    <p>&copy; ${new Date().getFullYear()} ${escapeHTML(data.personal.fullName)}. Desarrollado con dedicación.</p>
  </footer>

  <script src="scripts.js"></script>
</body>

</html>
`;

  fs.writeFileSync(HTML_FILE, htmlContent, 'utf8');
  console.log('⚡ index.html regenerado correctamente.');
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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
  console.log('4. Reconstruir index.html ahora');
  console.log('0. Salir');

  const option = await ask(rl, '\nElige una opción (0-4): ');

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
    buildHTML(data);

  } else if (option === '2') {
    console.log('\n--- AÑADIR ESTUDIO / CERTIFICACIÓN ---');
    const year = await ask(rl, 'Año / Periodo (ej: 2026): ');
    const title = await ask(rl, 'Título del estudio / certificación: ');
    const institution = await ask(rl, 'Institución (ej: Universidad de La Laguna): ');
    const details = await ask(rl, 'Detalles adicionales (opcional): ');
    const icon = await ask(rl, 'Clase de icono FontAwesome (ej: fas fa-award): ') || 'fas fa-graduation-cap';

    data.studies.unshift({ year, title, institution, details, icon });
    saveData(data);
    buildHTML(data);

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
    buildHTML(data);

  } else if (option === '4') {
    buildHTML(data);
  } else {
    console.log('¡Hasta luego!');
  }

  rl.close();
}

// Ejecución del script
const args = process.argv.slice(2);
if (args[0] === 'build') {
  const data = loadData();
  buildHTML(data);
} else {
  runCLI();
}
