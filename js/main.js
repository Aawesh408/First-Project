document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  function initMobileMenu() {
    const mobile = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if (!mobile || !navLinks) return;

    mobile.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      mobile.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        mobile.classList.remove('open');
      }
    });
  }

  // Smooth scroll for in-page anchors
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const href = anchor.getAttribute('href');
        if (href === '#' || href === '#!') return; // ignore placeholders
        if (href.startsWith('#')) {
          const el = document.querySelector(href);
          if (el) {
            e.preventDefault();
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });
  }

  // Footer feedback handling (store in localStorage)
  function initFeedback() {
    const textarea = document.getElementById('Feedback');
    const submitBtn = document.querySelector('footer .Review button');
    if (!textarea || !submitBtn) return;

    submitBtn.addEventListener('click', function () {
      const text = textarea.value.trim();
      if (!text) {
        alert('कृपया अपनी प्रतिक्रिया लिखें।');
        textarea.focus();
        return;
      }

      try {
        const key = 'hotel_feedbacks';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.push({ text: text, date: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(existing));
        alert('धन्यवाद! आपकी प्रतिक्रिया सेव कर दी गई है।');
        textarea.value = '';
      } catch (err) {
        console.error(err);
        alert('कुछ गलत हुआ — पुनः प्रयास करें।');
      }
    });
  }

  // Book buttons: show a simple booking prompt and save locally
  function initBookingButtons() {
    document.querySelectorAll('.book-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();

        // If user not logged in, send to register page
        const user = JSON.parse(localStorage.getItem('hotel_user') || 'null');
        if (!user) {
          // redirect to register page
          window.location.href = 'register.html';
          return;
        }

        // proceed with booking flow when logged in
        const room = (btn.closest('.pricing-card') || btn.closest('.room-card'))?.querySelector('h3, h2')?.textContent || 'Room';
        const name = user.name || user.email || prompt('अपना नाम दर्ज करें (Name):');
        if (!name) return alert('Booking cancelled');
        const date = prompt('आरक्षण की तारीख दर्ज करें (YYYY-MM-DD):');
        if (!date) return alert('Booking cancelled');

        try {
          const key = 'hotel_bookings';
          const existing = JSON.parse(localStorage.getItem(key) || '[]');
          existing.push({ name: name, date: date, room: room, created: new Date().toISOString() });
          localStorage.setItem(key, JSON.stringify(existing));
          alert('आपका आरक्षण स्थानीय रूप से सेव हो गया है। (Local booking saved)');
        } catch (err) {
          console.error(err);
          alert('Booking failed — try again');
        }
      });
    });
  }

  // Simple gallery lightbox for images linked in gallery sections
  function initGalleryLightbox() {
    document.querySelectorAll('.gallery a').forEach(function (link) {
      link.addEventListener('click', function (e) {
        const href = link.getAttribute('href');
        if (!href) return;
        // open overlay
        e.preventDefault();
        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.top = 0;
        overlay.style.left = 0;
        overlay.style.right = 0;
        overlay.style.bottom = 0;
        overlay.style.background = 'rgba(0,0,0,0.85)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.zIndex = 9999;

        const img = document.createElement('img');
        img.src = href;
        img.style.maxWidth = '95%';
        img.style.maxHeight = '95%';
        img.style.boxShadow = '0 10px 40px rgba(0,0,0,0.6)';
        img.alt = '';

        overlay.appendChild(img);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', function () {
          overlay.remove();
        });
      });
    });
  }

  // Initialize all features
  initMobileMenu();
  initSmoothScroll();
  initFeedback();
  initBookingButtons();
  initGalleryLightbox();
});
