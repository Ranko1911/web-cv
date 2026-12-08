document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú hamburguesa móvil (accesible: aria-expanded, cierre con Escape o clic fuera)
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

  const setMenu = (open) => {
    if (!navLinks) return;
    navLinks.classList.toggle('active', open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    if (menuIcon) {
      menuIcon.classList.toggle('fa-bars', !open);
      menuIcon.classList.toggle('fa-xmark', open);
    }
  };

  if (menuToggle && navLinks) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.classList.contains('active')) return;
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
    });
  }

  // 2. Header: estado al hacer scroll + barra de progreso de lectura
  const header = document.getElementById('header');
  const progressBar = document.getElementById('scroll-progress');
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 12);

    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(y / scrollable, 1) : 0;
      progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });

  onScroll();

  // 3. ScrollSpy: resalta la sección visible en la navegación
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  if (sections.length && allNavLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        allNavLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }

  // 4. Copiar email al portapapeles
  const copyBtn = document.getElementById('copy-email-btn');
  const copyText = document.getElementById('copy-text');

  if (copyBtn && copyText) {
    const emailToCopy = copyBtn.dataset.email || '';

    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailToCopy);

        const originalText = copyText.textContent;
        const icon = copyBtn.querySelector('i');

        copyText.textContent = '¡Copiado!';
        copyBtn.classList.add('is-copied');
        if (icon) icon.className = 'fas fa-check';

        setTimeout(() => {
          copyText.textContent = originalText;
          copyBtn.classList.remove('is-copied');
          if (icon) icon.className = 'fas fa-copy';
        }, 2000);
      } catch (err) {
        console.error('Error al copiar el email:', err);
        copyText.textContent = 'No se pudo copiar';
      }
    });
  }

  // 5. Descargar CV en PDF
  // Abre cv.html (documento ATS de una columna) y lanza el diálogo de impresión.
  // Si el navegador bloquea la apertura automática, el usuario puede usar "Descargar como PDF".
  const downloadBtn = document.getElementById('download-cv');

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const cvWindow = window.open('cv.html?print=1', '_blank');

      if (!cvWindow) {
        window.location.href = 'cv.html?print=1';
      }
    });
  }
});
