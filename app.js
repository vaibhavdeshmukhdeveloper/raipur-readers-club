/* ==========================================================================
   Raipur Readers Club - Script System
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollIndicator();
  initHeaderScroll();
  initMobileMenu();
  initThemeManager();
  initScrollReveal();
  initStatsCounter();
  initCountdown();
  initLightbox();
  initFAQAccordion();
  initActiveNavLinkOnScroll();
});

/* --------------------------------------------------------------------------
   1. Scroll Progress Bar
   -------------------------------------------------------------------------- */
function initScrollIndicator() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const windowScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (windowScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  });
}

/* --------------------------------------------------------------------------
   2. Header Scroll Effect
   -------------------------------------------------------------------------- */
function initHeaderScroll() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* --------------------------------------------------------------------------
   3. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navDrawer = document.getElementById('mobile-nav');
  const navLinks = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !navDrawer) return;

  function toggleMenu() {
    const isExpanded = toggleBtn.classList.contains('active');
    toggleBtn.classList.toggle('active');
    navDrawer.classList.toggle('active');
    
    // Accessibility states
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    navDrawer.setAttribute('aria-hidden', isExpanded);
  }

  toggleBtn.addEventListener('click', toggleMenu);

  // Close when links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navDrawer.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (navDrawer.classList.contains('active') && 
        !navDrawer.contains(e.target) && 
        !toggleBtn.contains(e.target)) {
      toggleMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Light / Dark Theme Manager
   -------------------------------------------------------------------------- */
function initThemeManager() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  if (!themeToggleBtn) return;

  // Retrieve previous choice or system defaults
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
  } else {
    body.classList.remove('dark-theme');
    body.classList.add('light-theme');
  }

  themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
  });
}

/* --------------------------------------------------------------------------
   5. Scroll-triggered Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   6. Dynamic Statistics Counter Animation
   -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statsElements = document.querySelectorAll('.stat-number');
  if (statsElements.length === 0) return;

  const observeTarget = document.querySelector('.stats-grid');
  if (!observeTarget) return;

  let animated = false;

  const animateStats = () => {
    statsElements.forEach(stat => {
      const targetVal = parseInt(stat.getAttribute('data-target'), 10);
      const duration = 2000; // ms
      let currentVal = 0;
      const stepTime = Math.min(Math.max(Math.floor(duration / targetVal), 15), 50);
      
      if (targetVal === 0) {
        stat.textContent = '0';
        return;
      }

      const timer = setInterval(() => {
        currentVal += Math.ceil(targetVal / 100);
        if (currentVal >= targetVal) {
          stat.textContent = targetVal;
          clearInterval(timer);
        } else {
          stat.textContent = currentVal;
        }
      }, stepTime);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry.isIntersecting && !animated) {
      animateStats();
      animated = true;
      observer.unobserve(observeTarget);
    }
  }, {
    threshold: 0.2
  });

  observer.observe(observeTarget);
}

/* --------------------------------------------------------------------------
   7. Meetup Countdown Timer
   -------------------------------------------------------------------------- */
function initCountdown() {
  const countdownEl = document.getElementById('meetup-countdown');
  if (!countdownEl) return;

  const targetDateStr = countdownEl.getAttribute('data-date');
  const targetDate = new Date(targetDateStr).getTime();

  const daysVal = document.getElementById('days');
  const hoursVal = document.getElementById('hours');
  const minsVal = document.getElementById('minutes');
  const secsVal = document.getElementById('seconds');

  if (!daysVal || !hoursVal || !minsVal || !secsVal) return;

  const updateClock = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      clearInterval(timerInterval);
      countdownEl.innerHTML = `<div class="meetup-ongoing-badge">🔥 Chapter 42 is live now or recently completed! Meet us in the park!</div>`;
      return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));
    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distance % (1000 * 60)) / 1000);

    daysVal.textContent = d < 10 ? '0' + d : d;
    hoursVal.textContent = h < 10 ? '0' + h : h;
    minsVal.textContent = m < 10 ? '0' + m : m;
    secsVal.textContent = s < 10 ? '0' + s : s;
  };

  updateClock(); // Initial run
  const timerInterval = setInterval(updateClock, 1000);
}

/* --------------------------------------------------------------------------
   8. Moments Image Lightbox Gallery
   -------------------------------------------------------------------------- */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');

  if (!lightbox || galleryItems.length === 0 || !lightboxImg || !lightboxCaption || !closeBtn) return;

  let lastActiveElement = null;

  function openLightbox(item) {
    const img = item.querySelector('img');
    const captionText = item.getAttribute('data-caption');

    if (img) {
      // Record focus trigger
      lastActiveElement = document.activeElement;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = captionText || img.alt;
      
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden'; // Lock scrolling
      
      // Shift focus to close button
      setTimeout(() => {
        closeBtn.focus();
      }, 50);
    }
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Unlock scrolling
    
    // Return focus to triggering gallery item
    if (lastActiveElement) {
      lastActiveElement.focus();
    }

    setTimeout(() => {
      lightboxImg.src = '';
    }, 300);
  }

  // Click Activation
  galleryItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    
    // Keyboard activation (Enter / Space)
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content-container')) {
      closeLightbox();
    }
  });

  // Lightbox Focus & Keyboard Trap
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    // ESC Close Key Support
    if (e.key === 'Escape') {
      closeLightbox();
      return;
    }

    // Focus Trap: Only close button is interactive inside our Lightbox
    if (e.key === 'Tab') {
      e.preventDefault();
      closeBtn.focus(); // Keep focus pinned to close button
    }
  });
}

/* --------------------------------------------------------------------------
   9. FAQs Accordion System
   -------------------------------------------------------------------------- */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  if (faqItems.length === 0) return;

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const answer = item.querySelector('.faq-answer');

    if (!trigger || !answer) return;

    // Dynamic auto-height calculation to prevent clipping on window resize
    const setAutoHeight = (e) => {
      if (e.propertyName === 'max-height') {
        if (item.classList.contains('active')) {
          answer.style.maxHeight = 'none';
        }
      }
    };
    answer.addEventListener('transitionend', setAutoHeight);

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other FAQs
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          const otherAnswer = otherItem.querySelector('.faq-answer');
          otherAnswer.style.maxHeight = otherAnswer.scrollHeight + 'px';
          setTimeout(() => {
            otherAnswer.style.maxHeight = '0px';
          }, 10);
        }
      });

      // Toggle this FAQ
      if (isActive) {
        item.classList.remove('active');
        trigger.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        setTimeout(() => {
          answer.style.maxHeight = '0px';
        }, 10);
      } else {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}


/* --------------------------------------------------------------------------
   11. Active Navigation Indicator on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavLinkOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (sections.length === 0) return;

  window.addEventListener('scroll', () => {
    let currentId = '';
    const scrollPosition = window.scrollY + 200; // Offset for header trigger

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    const updateActiveState = (links) => {
      links.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    };

    updateActiveState(desktopLinks);
    updateActiveState(mobileLinks);
  });
}
