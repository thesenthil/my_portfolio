// ===================== Senthil — Portfolio Interactions =====================
document.addEventListener('DOMContentLoaded', () => {
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);

  /* ---------------------------------------------------------
   * 1. DARK / LIGHT MODE TOGGLE (persisted in localStorage)
   * --------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const THEME_KEY = 'senthil-portfolio-mode';

  const applyMode = (mode) => {
    if (mode === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  };

  // Respect saved preference, otherwise fall back to system preference
  const savedMode = localStorage.getItem(THEME_KEY);
  if (savedMode) {
    applyMode(savedMode);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyMode('light');
  }

  themeToggleBtn?.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light-mode');
    const next = isLight ? 'dark' : 'light';
    applyMode(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* ---------------------------------------------------------
   * 2. ACCENT COLOR CYCLE (click the "S." logo)
   * --------------------------------------------------------- */
  const themes = ['theme-violet', 'theme-cyan', 'theme-green', 'theme-orange'];
  const ACCENT_KEY = 'senthil-portfolio-accent';
  const logoToggle = document.getElementById('logo-theme-toggle');

  let currentThemeIndex = 0;
  const savedAccent = localStorage.getItem(ACCENT_KEY);
  if (savedAccent && themes.includes(savedAccent)) {
    document.body.classList.remove('theme-violet');
    document.body.classList.add(savedAccent);
    currentThemeIndex = themes.indexOf(savedAccent);
  }

  logoToggle?.addEventListener('click', () => {
    document.body.classList.remove(themes[currentThemeIndex]);
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    document.body.classList.add(themes[currentThemeIndex]);
    localStorage.setItem(ACCENT_KEY, themes[currentThemeIndex]);

    logoToggle.style.transform = 'scale(1.2) rotate(5deg)';
    setTimeout(() => { logoToggle.style.transform = 'scale(1) rotate(0deg)'; }, 200);
  });

  /* ---------------------------------------------------------
   * 3. MOBILE NAVIGATION (hamburger menu)
   * --------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinksWrap = document.getElementById('nav-links');
  const navOverlay = document.getElementById('nav-overlay');

  const closeMobileNav = () => {
    hamburger?.classList.remove('active');
    navLinksWrap?.classList.remove('open');
    navOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  };

  const openMobileNav = () => {
    hamburger?.classList.add('active');
    navLinksWrap?.classList.add('open');
    navOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  hamburger?.addEventListener('click', () => {
    const isOpen = navLinksWrap?.classList.contains('open');
    isOpen ? closeMobileNav() : openMobileNav();
  });

  navOverlay?.addEventListener('click', closeMobileNav);

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileNav);
  });

  // Close mobile nav on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });

  /* ---------------------------------------------------------
   * 4. SMOOTH SCROLL for in-page anchor links
   *    (CSS handles most of it via scroll-behavior, but we
   *     add JS fallback + offset for the fixed navbar)
   * --------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('main-nav')?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.pageYOffset - (navHeight - 10);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------------------------------------------------------
   * 5. NAVBAR: scrolled state + active link highlighting
   * --------------------------------------------------------- */
  const mainNav = document.getElementById('main-nav');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');
  const scrollProgressH = document.querySelector('.scroll-progress-h');

  const onScroll = () => {
    // Navbar background
    if (window.scrollY > 40) {
      mainNav?.classList.add('scrolled');
    } else {
      mainNav?.classList.remove('scrolled');
    }

    // Back to top button
    if (window.scrollY > 600) {
      backToTopBtn?.classList.add('show');
    } else {
      backToTopBtn?.classList.remove('show');
    }

    // Scroll progress bar
    const scrollTotal = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = height > 0 ? (scrollTotal / height) * 100 : 0;
    if (scrollProgressH) scrollProgressH.style.width = `${scrollPercent}%`;

    // Active nav link
    let currentSection = '';
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom >= 120) {
        currentSection = section.id;
      }
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('active-link', a.getAttribute('href') === `#${currentSection}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------------
   * 6. CUSTOM CURSOR + MAGNETIC BUTTONS + 3D TILT
   *    (desktop / non-touch only)
   * --------------------------------------------------------- */
  if (!isTouchDevice) {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDot) {
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      }
    });

    const lerp = (a, b, n) => (1 - n) * a + n * b;

    const renderCursor = () => {
      ringX = lerp(ringX, mouseX, 0.15);
      ringY = lerp(ringY, mouseY, 0.15);
      if (cursorRing) {
        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;
      }
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    const interactives = document.querySelectorAll('a, button, .bento-cell, #logo-theme-toggle');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (!cursorRing) return;
        cursorRing.style.width = '58px';
        cursorRing.style.height = '58px';
        cursorRing.style.backgroundColor = 'rgba(255,255,255,0.05)';
      });
      el.addEventListener('mouseleave', () => {
        if (!cursorRing) return;
        cursorRing.style.width = '40px';
        cursorRing.style.height = '40px';
        cursorRing.style.backgroundColor = 'transparent';
      });
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const h = rect.width / 2;
        const v = rect.height / 2;
        const x = e.clientX - rect.left - h;
        const y = e.clientY - rect.top - v;
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
      });
    });

    // 3D tilt on bento cells
    document.querySelectorAll('.bento-cell').forEach((cell) => {
      cell.addEventListener('mousemove', (e) => {
        const rect = cell.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        cell.style.setProperty('--mouse-x', `${x}px`);
        cell.style.setProperty('--mouse-y', `${y}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;

        cell.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      });
      cell.addEventListener('mouseleave', () => {
        cell.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  /* ---------------------------------------------------------
   * 7. SCROLL REVEAL (IntersectionObserver) + counters + bars
   * --------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');
  const revealOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('active');

      // Count-up stats
      entry.target.querySelectorAll('.stat-num').forEach((stat) => {
        if (stat.classList.contains('counted')) return;
        stat.classList.add('counted');
        const target = parseFloat(stat.getAttribute('data-target'));
        const suffix = stat.getAttribute('data-suffix') || '';
        const duration = 1600;
        const startTime = performance.now();

        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const current = target * progress;
          stat.innerText = (target % 1 !== 0 ? current.toFixed(1) : Math.ceil(current)) + (progress >= 1 ? suffix : '');
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });

      // Skill bar fills
      entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
        const width = bar.getAttribute('data-width');
        requestAnimationFrame(() => { bar.style.width = `${width}%`; });
      });

      observer.unobserve(entry.target);
    });
  }, revealOptions);

  revealElements.forEach((el) => revealOnScroll.observe(el));

  /* ---------------------------------------------------------
   * 8. SCRAMBLE TEXT EFFECT (hero name)
   * --------------------------------------------------------- */
  const scrambleElement = document.querySelector('.scramble-text');
  if (scrambleElement) {
    const originalText = scrambleElement.getAttribute('data-value') || scrambleElement.innerText;
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let interval = null;

    const triggerScramble = () => {
      let iteration = 0;
      clearInterval(interval);
      interval = setInterval(() => {
        scrambleElement.innerText = originalText
          .split('')
          .map((letter, index) => {
            if (index < iteration) return originalText[index];
            return letters[Math.floor(Math.random() * 26)];
          })
          .join('');
        if (iteration >= originalText.length) clearInterval(interval);
        iteration += 1 / 3;
      }, 30);
    };

    setTimeout(triggerScramble, 700);
    scrambleElement.addEventListener('mouseenter', triggerScramble);
  }

  /* ---------------------------------------------------------
   * 9. FOOTER YEAR
   * --------------------------------------------------------- */
  const footerYear = document.getElementById('footer-year');
  if (footerYear) footerYear.innerText = new Date().getFullYear();

  /* ---------------------------------------------------------
   * 10. CONTACT FORM VALIDATION
   * --------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  const messageInput = document.getElementById('message');
  const charCountEl = document.getElementById('char-count');

  messageInput?.addEventListener('input', () => {
    if (charCountEl) charCountEl.textContent = String(messageInput.value.length);
  });

  const validators = {
    name: (v) => {
      if (!v.trim()) return 'Please enter your name.';
      if (v.trim().length < 2) return 'Name must be at least 2 characters.';
      return '';
    },
    email: (v) => {
      if (!v.trim()) return 'Please enter your email.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(v.trim())) return 'Please enter a valid email address.';
      return '';
    },
    subject: (v) => {
      if (!v.trim()) return 'Please enter a subject.';
      if (v.trim().length < 3) return 'Subject must be at least 3 characters.';
      return '';
    },
    message: (v) => {
      if (!v.trim()) return 'Please write a message.';
      if (v.trim().length < 10) return 'Message must be at least 10 characters.';
      if (v.length > 600) return 'Message must be under 600 characters.';
      return '';
    },
  };

  const showFieldError = (fieldName, message) => {
    const input = document.getElementById(fieldName);
    const errorEl = document.getElementById(`${fieldName}-error`);
    if (!input || !errorEl) return;
    if (message) {
      input.classList.add('invalid');
      errorEl.textContent = message;
      errorEl.classList.add('show');
    } else {
      input.classList.remove('invalid');
      errorEl.textContent = '';
      errorEl.classList.remove('show');
    }
  };

  const validateField = (fieldName) => {
    const input = document.getElementById(fieldName);
    if (!input) return true;
    const error = validators[fieldName] ? validators[fieldName](input.value) : '';
    showFieldError(fieldName, error);
    return !error;
  };

  ['name', 'email', 'subject', 'message'].forEach((fieldName) => {
    const input = document.getElementById(fieldName);
    input?.addEventListener('blur', () => validateField(fieldName));
    input?.addEventListener('input', () => {
      // Clear error as the user types a valid value again
      if (document.getElementById(fieldName)?.classList.contains('invalid')) {
        validateField(fieldName);
      }
    });
  });

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fields = ['name', 'email', 'subject', 'message'];
    const results = fields.map((f) => validateField(f));
    const isValid = results.every(Boolean);

    const statusEl = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');

    if (!isValid) {
      if (statusEl) {
        statusEl.className = 'form-status error';
        statusEl.innerHTML = '<i class="fas fa-circle-exclamation"></i> Please fix the errors above before sending.';
      }
      // Focus first invalid field
      const firstInvalid = fields.find((f) => document.getElementById(f)?.classList.contains('invalid'));
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    }

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    try {
      const res = await fetch('https://formspree.io/f/xvzenjwb', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json'
        },
        body: new URLSearchParams({ name, email, subject, message }).toString()
      });

      if (res.ok) {
        if (statusEl) {
          statusEl.className = 'form-status success';
          statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Thank you! Your message has been delivered directly to my email.';
        }
        form.reset();
        if (charCountEl) charCountEl.textContent = '0';
      } else {
        const data = await res.json().catch(() => ({}));
        const errText = data.errors ? data.errors.map(e => e.message).join(', ') : 'Failed to send message.';
        if (statusEl) {
          statusEl.className = 'form-status error';
          statusEl.innerHTML = `<i class="fas fa-circle-exclamation"></i> ${errText}`;
        }
      }
    } catch (err) {
      console.error('Submission error:', err);
      if (statusEl) {
        statusEl.className = 'form-status error';
        statusEl.innerHTML = '<i class="fas fa-circle-exclamation"></i> Network error: Could not reach backend server.';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      }
    }
  });
});
