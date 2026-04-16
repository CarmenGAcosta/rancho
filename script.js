document.addEventListener('DOMContentLoaded', function() {
  // Scroll suave para enlaces internos
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Efecto de aparición (fade in) para secciones al hacer scroll
  const sections = document.querySelectorAll('section, .section-box');
  const observerOptions = { threshold: 0.1 };

  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // Animación al seleccionar (click) las cajas de imagen (aplicable a otras secciones)
  const imgBoxes = document.querySelectorAll('.img-box');
  imgBoxes.forEach(box => {
    box.addEventListener('click', () => {
      box.classList.add('selected');
      setTimeout(() => box.classList.remove('selected'), 200);
    });
  });

  // Funcionalidad del botón "Volver arriba"
  const backToTopBtn = document.getElementById('backToTop');
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  window.addEventListener('scroll', () => {
    backToTopBtn.style.display = window.pageYOffset > 300 ? 'block' : 'none';
  });

  // Modal para fullscreen en Galería (solo para imágenes dentro de .gallery)
  const galleryImgBoxes = document.querySelectorAll('.gallery .img-box');
  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('modalImg');
  const closeModal = document.querySelector('.close-modal');

  galleryImgBoxes.forEach(box => {
    box.addEventListener('click', () => {
      // Obtener el background-image de la caja
      const bgImage = window.getComputedStyle(box).getPropertyValue('background-image');
      // Extraer la URL (quitando url("..."))
      const url = bgImage.slice(5, -2);
      modalImg.src = url;
      modal.style.display = 'block';
    });
  });

  // Cerrar modal al hacer click en el botón de cerrar
  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Cerrar modal al hacer click fuera de la imagen
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});
document.addEventListener('DOMContentLoaded', function() {
  // Selecciona todas las secciones con la clase "hero-section"
  const heroSections = document.querySelectorAll('.hero-section');

  // Opciones del Intersection Observer
  const options = {
    threshold: 0.5  // Activa la animación cuando al menos el 50% de la sección es visible
  };

  // Crea el observer
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Añade la clase 'fade-in' a la sección cuando entra en el viewport
        entry.target.classList.add('fade-in');
        // Deja de observar la sección para evitar reactivaciones
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Observa cada sección "hero-section"
  heroSections.forEach(section => {
    observer.observe(section);
  });
});
document.addEventListener('DOMContentLoaded', function() {
  const heroSections = document.querySelectorAll('.hero-section');
  const options = { threshold: 0.5 };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        // Si en Amenidades deseas que la animación se mantenga hasta la interacción,
        // puedes agregar un listener adicional y no desobservarla inmediatamente.
        // Por ejemplo, solo desobservar las secciones que no sean "amenidades":
        if (!entry.target.classList.contains('amenidades')) {
          observer.unobserve(entry.target);
        }
      }
    });
  }, options);
  heroSections.forEach(section => {
    observer.observe(section);
  });

  // Si se desea que, al interactuar (por ejemplo, mouseenter) en la sección de amenidades, 
  // se deje de animar o se finalice la animación, se puede agregar:
  const amenidadesSection = document.getElementById('amenidades');
  amenidadesSection.addEventListener('mouseenter', function() {
    // Aquí podrías, por ejemplo, desobservar o remover listeners si fuera necesario.
    // En este ejemplo, dejamos la animación en su estado final.
  });
});
