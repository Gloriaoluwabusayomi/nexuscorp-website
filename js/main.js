/* ============================================
   NEXUS CORP — MAIN JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAVBAR SCROLL ──
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
    document.getElementById('back-to-top')?.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // ── HAMBURGER ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu on link click
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── ACTIVE NAV LINK ──
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href === currentPath) link.classList.add('active');
  });

  // ── BACK TO TOP ──
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── INTERSECTION OBSERVER (fade-in) ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ── FAQ ACCORDION ──
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = '0';
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ── COUNTER ANIMATION ──
  const counters = document.querySelectorAll('.counter');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const suffix = el.dataset.suffix || '';
          let current = 0;
          const step = target / 60;
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = Math.floor(current) + suffix;
            if (current >= target) clearInterval(timer);
          }, 20);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));
  }

  // ── CONTACT FORM ──
  const contactForm = document.getElementById('contact-form');
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('[type="submit"]');
    const original = btn.innerHTML;
    btn.innerHTML = '✓ Message Sent!';
    btn.disabled = true;
    btn.style.background = '#2d7a4f';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      btn.style.background = '';
      btn.style.color = '';
      contactForm.reset();
    }, 3500);
  });

  // ── NEWSLETTER FORM ──
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      btn.textContent = '✓ Subscribed!';
      btn.disabled = true;
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.disabled = false;
      }, 3000);
    });
  });

  // ── COOKIE BANNER ──
  const cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner && !localStorage.getItem('nx-cookie')) {
    setTimeout(() => cookieBanner.classList.remove('hidden'), 1500);
  }
  document.getElementById('accept-cookies')?.addEventListener('click', () => {
    localStorage.setItem('nx-cookie', '1');
    cookieBanner.classList.add('hidden');
  });
  document.getElementById('decline-cookies')?.addEventListener('click', () => {
    cookieBanner.classList.add('hidden');
  });

  // ── PORTFOLIO FILTER ──
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-filterable');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category?.includes(filter);
        card.style.opacity = show ? '1' : '0.25';
        card.style.pointerEvents = show ? '' : 'none';
        card.style.transform = show ? '' : 'scale(0.95)';
      });
    });
  });

  // ── APPLY JOB MODAL ──
  document.querySelectorAll('.apply-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const jobTitle = btn.closest('.job-card')?.querySelector('h4')?.textContent || 'this position';
      alert(`Thank you for your interest in "${jobTitle}"!\n\nPlease send your CV and cover letter to:\ncareers@nexuscorp.com\n\nWe'll be in touch within 5 business days.`);
    });
  });

  // ── SMOOTH PAGE ENTRY ──
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.4s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });

  // ── TYPEWRITER effect (hero only) ──
  const typeTarget = document.getElementById('typewriter');
  if (typeTarget) {
    const words = ['Innovation', 'Excellence', 'Growth', 'Impact'];
    let wordIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
      const word = words[wordIndex];
      typeTarget.textContent = isDeleting ? word.slice(0, charIndex--) : word.slice(0, charIndex++);
      if (!isDeleting && charIndex === word.length + 1) { isDeleting = true; setTimeout(type, 1800); return; }
      if (isDeleting && charIndex === -1) { isDeleting = false; wordIndex = (wordIndex + 1) % words.length; setTimeout(type, 400); return; }
      setTimeout(type, isDeleting ? 60 : 90);
    }
    type();
  }
});
