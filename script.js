/* ============================================
   INVENTION BEAUTY SALON & AESTHETIC CENTER
   Custom JavaScript - Interactivity & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // =========================================
  // 1. MOBILE MENU TOGGLE
  // =========================================
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.contains('open');
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = isOpen ? '' : 'hidden';
      hamburger.setAttribute('aria-expanded', !isOpen);
      if (navOverlay) {
        navOverlay.classList.toggle('open');
      }
    });
  }

  // Close menu when link clicked
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function () {
      closeMobileMenu();
    });
  });

  // Close menu on overlay click
  if (navOverlay) {
    navOverlay.addEventListener('click', function () {
      closeMobileMenu();
    });
  }

  function closeMobileMenu() {
    if (navLinks && navLinks.classList.contains('open')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
      if (navOverlay) {
        navOverlay.classList.remove('open');
      }
    }
  }

  // =========================================
  // 2. NAVBAR SCROLL EFFECT
  // =========================================
  const navbar = document.querySelector('.navbar');

  function handleNavScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll(); // initial check

  // =========================================
  // 3. ACTIVE NAV LINK (based on scroll)
  // =========================================
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function updateActiveLink() {
    let current = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navAnchors.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink);

  // =========================================
  // 4. SCROLL REVEAL (IntersectionObserver)
  // =========================================
  const revealElements = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .zoom-in');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // =========================================
  // 5. BACK TO TOP BUTTON
  // =========================================
  const backToTop = document.querySelector('.back-to-top');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // =========================================
  // 6. HERO IMAGE PARALLAX / MOUSE TILT
  // =========================================
  const heroImageFrame = document.querySelector('.hero-image-frame');

  if (heroImageFrame && window.innerWidth > 968) {
    document.querySelector('.hero-section').addEventListener('mousemove', function (e) {
      const rect = heroImageFrame.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;

      heroImageFrame.style.transform =
        `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.02)`;
    });

    document.querySelector('.hero-section').addEventListener('mouseleave', function () {
      heroImageFrame.style.transform = 'perspective(1000px) rotateY(-3deg)';
    });
  }

  // =========================================
  // 7. COURSE ITEMS STAGGER ANIMATION
  // =========================================
  const courseItems = document.querySelectorAll('.course-item');
  courseItems.forEach((item, index) => {
    item.style.setProperty('--delay', `${index * 0.05}s`);
  });

  // =========================================
  // 8. COUNTER ANIMATION FOR REVIEW BADGE
  // =========================================
  function animateCounter(el, target, suffix) {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 20);
  }

  const ratingEl = document.querySelector('.review-badge-rating');
  if (ratingEl) {
    const ratingObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(ratingEl, 49, ' ★★★★★');
          ratingObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    ratingObserver.observe(ratingEl);
  }

  const reviewCountEl = document.querySelector('.review-count-num');
  if (reviewCountEl) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(reviewCountEl, 120, '+');
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    countObserver.observe(reviewCountEl);
  }

  // =========================================
  // 9. PARTICLES / FLOATING GOLD GLOW
  // =========================================
  const particlesContainer = document.querySelector('.particles-container');
  if (particlesContainer) {
    const particleCount = Math.min(30, Math.floor(window.innerWidth / 40));
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      const size = Math.random() * 4 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 20) + 's';
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      particlesContainer.appendChild(particle);
    }
  }

  // =========================================
  // 10. BOOKING FORM HANDLING
  // =========================================
  const bookingForm = document.getElementById('bookingForm');

  if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Gather form data
      const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        whatsapp: document.getElementById('whatsapp').value.trim(),
        city: document.getElementById('city').value.trim(),
        course: document.getElementById('course').value,
        batch: document.getElementById('batch').value,
        paymentMethod: document.getElementById('paymentMethod').value,
        transactionId: document.getElementById('transactionId').value.trim(),
        message: document.getElementById('notes').value.trim()
      };

      // Validation
      let errors = [];

      if (!formData.fullName) errors.push('Full Name is required.');
      if (!formData.phone) errors.push('Phone Number is required.');
      if (formData.phone && !formData.phone.match(/^[\d\+\-\(\)\s]{7,20}$/)) {
        errors.push('Please enter a valid Phone Number.');
      }
      if (!formData.whatsapp) errors.push('WhatsApp Number is required.');
      if (!formData.city) errors.push('City is required.');
      if (!formData.course) errors.push('Please select a Course.');
      if (!formData.batch) errors.push('Please select a Preferred Batch.');
      if (!formData.paymentMethod) errors.push('Please select a Payment Method.');

      if (errors.length > 0) {
        showToast('Form Error', errors.join(' '), 'error');
        return;
      }

      // Build WhatsApp message
      const whatsappMessage = [
        'New Course Booking Request',
        '',
        `Name: ${formData.fullName}`,
        `Phone: ${formData.phone}`,
        `WhatsApp: ${formData.whatsapp}`,
        `City: ${formData.city}`,
        `Course: ${formData.course}`,
        `Preferred Batch: ${formData.batch}`,
        `Payment Method: ${formData.paymentMethod}`,
        `Transaction ID: ${formData.transactionId || 'N/A'}`,
        `Message: ${formData.message || 'N/A'}`
      ].join('\n');

      // Encode for URL
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/923207171073?text=${encodedMessage}`;

      // Show success toast
      showToast(
        'Booking Ready!',
        'Your booking details are ready. Please send them on WhatsApp to confirm your seat.',
        'success'
      );

      // Open WhatsApp after a brief delay
      setTimeout(function () {
        window.open(whatsappUrl, '_blank');
      }, 1500);

      // Reset form
      bookingForm.reset();
    });
  }

  // =========================================
  // 11. TOAST NOTIFICATION
  // =========================================
  function showToast(title, message, type) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';

    const icon = type === 'error' ? 'fa-exclamation-circle' : 'fa-check-circle';
    const iconColor = type === 'error' ? '#ef4444' : 'var(--gold)';

    toast.innerHTML = `
      <div class="toast-icon" style="color:${iconColor}">
        <i class="fas ${icon}"></i>
      </div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" onclick="this.parentElement.remove()">
        <i class="fas fa-times"></i>
      </button>
    `;

    container.appendChild(toast);

    // Auto remove after 6 seconds
    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(120%)';
        toast.style.transition = '0.4s ease';
        setTimeout(() => {
          if (toast.parentElement) toast.remove();
        }, 400);
      }
    }, 6000);
  }

  // =========================================
  // 12. DIRECT CALL & WHATSAPP BUTTONS
  // =========================================
  document.querySelectorAll('.btn-call').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'tel:03207171073';
    });
  });

  document.querySelectorAll('.btn-call-2').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'tel:03334171216';
    });
  });

  // =========================================
  // 13. SMOOTH SCROLL FOR ANCHOR LINKS
  // =========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarEl = document.querySelector('.navbar');
        const navHeight = navbarEl ? navbarEl.offsetHeight + 10 : 80;
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // =========================================
  // 14. IMAGE ERROR FALLBACK
  // =========================================
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function () {
      this.style.display = 'none';
      const fallback = this.nextElementSibling;
      if (fallback && fallback.classList.contains('img-fallback')) {
        fallback.style.display = 'flex';
      }
    });
  });

  // =========================================
  // 15. RESIZE HANDLER
  // =========================================
  let resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    // Close mobile menu when resizing to desktop
    if (window.innerWidth > 1024) {
      closeMobileMenu();
    }
    resizeTimer = setTimeout(function () {
      // Re-init particles on resize
      if (particlesContainer) {
        const newCount = Math.min(30, Math.floor(window.innerWidth / 40));
        const existing = particlesContainer.querySelectorAll('.particle');
        if (existing.length !== newCount) {
          particlesContainer.innerHTML = '';
          for (let i = 0; i < newCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
            particle.style.animationDelay = (Math.random() * 20) + 's';
            particle.style.opacity = Math.random() * 0.3 + 0.1;
            particlesContainer.appendChild(particle);
          }
        }
      }

      // Re-observe reveal elements
      revealElements.forEach(el => {
        if (!el.classList.contains('revealed')) {
          revealObserver.observe(el);
        }
      });
    }, 250);
  });

  // =========================================
  // 16. KEYBOARD NAVIGATION
  // =========================================
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });

  // =========================================
  // 17. MACHINE CARDS AUTO-SCROLL ON MOBILE
  // =========================================
  // (no-op, just decorative)

  console.log('%c Invention Beauty Salon & Aesthetic Center ',
    'background:#d4af37;color:#000;font-size:1.2rem;font-weight:bold;padding:8px 16px;border-radius:4px;');
  console.log('%c Premium Landing Page Loaded ',
    'color:#d4af37;font-size:0.9rem;');

});
