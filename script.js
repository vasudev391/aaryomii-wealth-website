/* ============================================
   AARYOMII WEALTH — JavaScript
   - Navbar scroll behaviour
   - Hamburger menu toggle
   - Animated counter stats
   - FAQ accordion
   - Testimonial carousel
   - Scroll reveal animation
   - Contact form handling
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- 1. NAVBAR SCROLL ---- */
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  /* ---- 2. HAMBURGER TOGGLE ---- */
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ---- 3. SCROLL REVEAL ---- */
  const revealEls = document.querySelectorAll(
    '.service-card, .why-item, .process-step, .testimonial-card, .faq-item, .about-card, .contact-detail'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- 4. COUNTER ANIMATION ---- */
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let countersStarted = false;
  const heroSection = document.querySelector('.hero');

  const startCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 1800;
      const step = (target / duration) * 16;
      let current = 0;
      const tick = () => {
        current = Math.min(current + step, target);
        counter.textContent = Math.floor(current);
        if (current < target) requestAnimationFrame(tick);
        else counter.textContent = target;
      };
      requestAnimationFrame(tick);
    });
  };

  const counterObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !countersStarted) {
      countersStarted = true;
      setTimeout(startCounters, 600);
    }
  }, { threshold: 0.5 });
  if (heroSection) counterObserver.observe(heroSection);

  /* ---- 5. FAQ ACCORDION ---- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');
    question.addEventListener('click', () => {
      const isOpen = question.getAttribute('aria-expanded') === 'true';
      // Close all
      faqItems.forEach(i => {
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        i.querySelector('.faq-answer').classList.remove('open');
      });
      // Toggle current
      if (!isOpen) {
        question.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  /* ---- 6. TESTIMONIAL CAROUSEL (mobile) ---- */
  const track  = document.getElementById('testimonials-track');
  const dots   = document.querySelectorAll('.dot');
  const btnPrev = document.getElementById('testimonial-prev');
  const btnNext = document.getElementById('testimonial-next');
  const cards  = track ? track.querySelectorAll('.testimonial-card') : [];
  let currentIndex = 0;
  let isCarouselMode = false;

  const updateCarousel = () => {
    isCarouselMode = window.innerWidth <= 768;
    if (!isCarouselMode) {
      // Show all cards on desktop
      cards.forEach(c => { c.style.display = ''; c.style.opacity = '1'; });
      return;
    }
    // Single card mobile carousel
    cards.forEach((c, i) => {
      c.style.display = i === currentIndex ? 'flex' : 'none';
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
  };

  const goTo = (idx) => {
    currentIndex = (idx + cards.length) % cards.length;
    updateCarousel();
  };

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(currentIndex - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(currentIndex + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));

  window.addEventListener('resize', updateCarousel);
  updateCarousel();

  /* ---- 7. CONTACT FORM ---- */
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('#form-submit-btn');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      // Simulate async send
      setTimeout(() => {
        form.style.display = 'none';
        success.style.display = 'flex';
      }, 1200);
    });
  }

  /* ---- 8. SMOOTH SCROLL OFFSET for fixed nav ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---- 9. ACTIVE NAV LINK HIGHLIGHT ---- */
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');
  const highlightNav = () => {
    const scrollY = window.scrollY + navbar.offsetHeight + 20;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const bot = top + sec.offsetHeight;
      const id  = sec.getAttribute('id');
      const match = document.querySelector(`.nav-link[href="#${id}"]`);
      if (match) match.classList.toggle('active-nav', scrollY >= top && scrollY < bot);
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

});
