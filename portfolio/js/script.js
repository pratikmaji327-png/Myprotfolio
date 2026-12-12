(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const progressBar = document.querySelector('#scroll-progress-bar');
  const year = document.querySelector('#current-year');
  const typedRole = document.querySelector('#typed-role');
  const roles = [
    'Information Technology Student',
    'Aspiring Software Developer',
    'Frontend Developer',
    'Problem Solver',
    'Tech Enthusiast'
  ];

  year.textContent = new Date().getFullYear();

  if (menuToggle && navMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      navMenu.classList.remove('is-open');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
      navMenu.classList.toggle('is-open', !isOpen);
    });

    navMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id === 'interests' ? 'projects' : entry.target.id;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === `#${activeId}`;
          link.classList.toggle('is-active', isActive);
          if (isActive) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  let scrollQueued = false;
  const updateScrollProgress = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) {
      window.requestAnimationFrame(updateScrollProgress);
      scrollQueued = true;
    }
  }, { passive: true });
  updateScrollProgress();

  if (typedRole && !reducedMotion) {
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;

    const typeNext = () => {
      const currentRole = roles[roleIndex];
      typedRole.textContent = currentRole.slice(0, characterIndex);
      if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        window.setTimeout(typeNext, 1750);
        return;
      }
      if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
      characterIndex += deleting ? -1 : 1;
      window.setTimeout(typeNext, deleting ? 38 : 68);
    };

    window.setTimeout(typeNext, 1750);
  }

  const contactForm = document.querySelector('#contact-form');
  const formNote = document.querySelector('#form-note');
  if (contactForm && formNote) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();
      const subject = encodeURIComponent(`Portfolio hello from ${name}`);
      const body = encodeURIComponent(`Hi Pratik,\n\n${message}\n\n${name}\n${email}`);
      const mailto = `mailto:pratik.maji@example.com?subject=${subject}&body=${body}`;

      if (mailto.length > 1800) {
        formNote.textContent = 'That note is a little long to prepare in an email link. Please shorten it and try again.';
        formNote.classList.add('is-error');
        formNote.classList.remove('is-success');
        return;
      }

      formNote.textContent = 'Your email app should open with this message ready. Nothing has been sent from this page.';
      formNote.classList.add('is-success');
      formNote.classList.remove('is-error');
      window.location.href = mailto;
    });
  }

  if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        const rotateY = (x - 0.5) * 3;
        const rotateX = (0.5 - y) * 3;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
})();
