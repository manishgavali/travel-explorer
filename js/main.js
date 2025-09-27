// main.js — small interactivity: counters, reveal on scroll, booking form UI validation & minor UX

document.addEventListener('DOMContentLoaded', function () {
  // set year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Animated counters on hero
  const counters = document.querySelectorAll('.stat-num');
  const speed = 1200; // ms
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    counters.forEach((el) => {
      const target = +el.dataset.target;
      let start = 0;
      const step = Math.ceil(target / (speed / 16));
      const timer = setInterval(() => {
        start += step;
        if (start >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = start;
        }
      }, 16);
    });
    countersAnimated = true;
  }

  // reveal on scroll for elements with .reveal
  const revealEls = document.querySelectorAll('.reveal, .section-header, .hover-card, .img-card, .carousel-img');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.matches('.stat-num') || entry.target.closest('.hero-section')) {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  // Also animate counters when hero is visible (cover case)
  const hero = document.querySelector('.hero-section');
  if (hero) {
    const heroObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) animateCounters();
    }, { threshold: 0.2 });
    heroObs.observe(hero);
  }

  // Booking form fake submit
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simple front-end validation hint
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      if (!name || !email) {
        alert('Please enter name & email');
        return;
      }
      // Show a lovely success microinteraction:
      const btn = bookingForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Request sent ✓';
      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Request Booking';
        bookingForm.reset();
      }, 1800);
    });
  }

  // Modal booking form
  const modalForm = document.getElementById('modalBookingForm');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = modalForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';
      setTimeout(() => {
        const modalInstance = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        if (modalInstance) modalInstance.hide();
        btn.disabled = false;
        btn.textContent = 'Send Request';
        modalForm.reset();
        // small toast-like feedback (simple)
        alert('Thanks — your request has been sent! We will contact you within 24 hours.');
      }, 1200);
    });
  }

  // Smooth-close mobile navbar on nav-link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.querySelector('.navbar-collapse');
      if (nav.classList.contains('show')) {
        bootstrap.Collapse.getInstance(nav).hide();
      }
    });
  });

  // Parallax subtle effect for hero overlay parallax on scroll (small translateY)
  const heroVideo = document.querySelector('.hero-video');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (heroVideo) {
      heroVideo.style.transform = `translateY(${scrolled * 0.12}px)`;
    }
  });

});
