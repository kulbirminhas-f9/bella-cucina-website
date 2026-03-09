/* ========================================
   Bella Cucina — Main JavaScript
   ======================================== */

(function () {
  'use strict';

  /* --- Navbar scroll effect --- */
  const navbar = document.getElementById('navbar');

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Mobile nav toggle --- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    const isOpen = navMenu.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile nav on link click
  navMenu.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* --- Menu category tabs --- */
  const tabs = document.querySelectorAll('.menu-tab');
  const categories = document.querySelectorAll('.menu-category');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var category = this.getAttribute('data-category');

      tabs.forEach(function (t) { t.classList.remove('active'); });
      categories.forEach(function (c) { c.classList.remove('active'); });

      this.classList.add('active');
      var target = document.getElementById('cat-' + category);
      if (target) {
        target.classList.add('active');
      }
    });
  });

  /* --- Reservation form --- */
  var form = document.getElementById('reservationForm');
  var formSuccess = document.getElementById('formSuccess');
  var newReservationBtn = document.getElementById('newReservation');

  // Set minimum date to today
  var dateInput = document.getElementById('resDate');
  if (dateInput) {
    var today = new Date();
    var yyyy = today.getFullYear();
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var dd = String(today.getDate()).padStart(2, '0');
    dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
  }

  function clearErrors() {
    form.querySelectorAll('.error').forEach(function (el) {
      el.classList.remove('error');
    });
    form.querySelectorAll('.error-msg').forEach(function (el) {
      el.remove();
    });
  }

  function showError(input, message) {
    input.classList.add('error');
    var msg = document.createElement('div');
    msg.className = 'error-msg';
    msg.textContent = message;
    input.parentNode.appendChild(msg);
  }

  function validateForm() {
    clearErrors();
    var valid = true;

    var name = document.getElementById('resName');
    if (!name.value.trim()) {
      showError(name, 'Please enter your name');
      valid = false;
    }

    var email = document.getElementById('resEmail');
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      showError(email, 'Please enter a valid email address');
      valid = false;
    }

    var date = document.getElementById('resDate');
    if (!date.value) {
      showError(date, 'Please select a date');
      valid = false;
    }

    var time = document.getElementById('resTime');
    if (!time.value) {
      showError(time, 'Please select a time');
      valid = false;
    }

    var partySize = document.getElementById('resPartySize');
    if (!partySize.value) {
      showError(partySize, 'Please select party size');
      valid = false;
    }

    return valid;
  }

  function formatDate(dateStr) {
    var parts = dateStr.split('-');
    var d = new Date(parts[0], parts[1] - 1, parts[2]);
    var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  }

  function formatTime(timeVal) {
    var parts = timeVal.split(':');
    var h = parseInt(parts[0], 10);
    var m = parts[1];
    var ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + m + ' ' + ampm;
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateForm()) {
        return;
      }

      var name = document.getElementById('resName').value.trim();
      var email = document.getElementById('resEmail').value.trim();
      var date = document.getElementById('resDate').value;
      var time = document.getElementById('resTime').value;
      var partySize = document.getElementById('resPartySize');
      var partySizeText = partySize.options[partySize.selectedIndex].text;

      // Show confirmation
      document.getElementById('confirmName').textContent = name;
      document.getElementById('confirmDate').textContent = formatDate(date);
      document.getElementById('confirmTime').textContent = formatTime(time);
      document.getElementById('confirmParty').textContent = partySizeText;
      document.getElementById('confirmEmail').textContent = email;

      form.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (newReservationBtn) {
    newReservationBtn.addEventListener('click', function () {
      form.reset();
      clearErrors();
      form.hidden = false;
      formSuccess.hidden = true;
    });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offset = navbar.offsetHeight + 10;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* --- Intersection Observer for scroll animations --- */
  var observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.menu-item, .location-card, .about-content, .reservations-form-wrap').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

})();
