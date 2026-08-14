document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú Hamburguesa Móvil
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      if (menuIcon) {
        if (navLinks.classList.contains('active')) {
          menuIcon.classList.remove('fa-bars');
          menuIcon.classList.add('fa-xmark');
        } else {
          menuIcon.classList.remove('fa-xmark');
          menuIcon.classList.add('fa-bars');
        }
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (menuIcon) {
          menuIcon.classList.remove('fa-xmark');
          menuIcon.classList.add('fa-bars');
        }
      });
    });
  }

  // 2. Cambio de estilo del Header al hacer Scroll (Optimizado con pasivo y cambio solo de estado)
  const header = document.getElementById('header');
  let isScrolled = false;

  window.addEventListener('scroll', () => {
    const shouldBeScrolled = window.scrollY > 40;
    if (shouldBeScrolled !== isScrolled) {
      isScrolled = shouldBeScrolled;
      if (header) {
        header.classList.toggle('scrolled', isScrolled);
      }
    }
  }, { passive: true });

  // 3. ScrollSpy: Resaltar enlace activo según la sección visible (Optimizado)
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        allNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // 4. Copiar Email al Portapapeles
  const copyBtn = document.getElementById('copy-email-btn');
  const copyText = document.getElementById('copy-text');
  const emailToCopy = 'ancorgc01@gmail.com';

  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailToCopy).then(() => {
        const originalText = copyText.textContent;
        const icon = copyBtn.querySelector('i');
        
        copyText.textContent = '¡Copiado!';
        if (icon) {
          icon.className = 'fas fa-check';
        }
        copyBtn.style.borderColor = '#38bdf8';
        copyBtn.style.color = '#38bdf8';

        setTimeout(() => {
          copyText.textContent = originalText;
          if (icon) {
            icon.className = 'fas fa-copy';
          }
          copyBtn.style.borderColor = '';
          copyBtn.style.color = '';
        }, 2000);
      }).catch(err => {
        console.error('Error al copiar el email:', err);
      });
    });
  }

  // 5. Spotlight Cursor Effect Optimizado (Caché de posición y requestAnimationFrame)
  const spotlightCards = document.querySelectorAll('.project-card, .skill-card, .about-card, .contact-card, .timeline-content');
  spotlightCards.forEach(card => {
    let rect = null;
    let rafId = null;

    card.addEventListener('mouseenter', () => {
      rect = card.getBoundingClientRect();
    });

    window.addEventListener('resize', () => {
      rect = null;
    }, { passive: true });

    card.addEventListener('mousemove', (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    }, { passive: true });
  });
});


