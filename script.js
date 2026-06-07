document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('.theme-toggle-icon') : null;
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const animatedSections = document.querySelectorAll('.reveal-up');

  const moonIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.8 6.8 0 0 0 21 12.8Z" />
    </svg>
  `;

  const sunIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M4.93 19.07l1.41-1.41" />
      <path d="M17.66 6.34l1.41-1.41" />
    </svg>
  `;

  const getTheme = () => document.documentElement.classList.contains('dark-theme') ? 'dark' : 'light';

  const applyTheme = (theme, persist = true) => {
    const useDark = theme === 'dark';
    document.documentElement.classList.toggle('dark-theme', useDark);

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(!useDark));
      themeToggle.setAttribute('aria-label', useDark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    if (themeIcon) {
      themeIcon.innerHTML = useDark ? moonIcon : sunIcon;
    }

    if (persist) {
      try {
        localStorage.setItem('shopease-theme', theme);
      } catch (error) {
        // Ignore storage errors and keep the current session theme.
      }
    }
  };

  applyTheme(getTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  if (animatedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    animatedSections.forEach((element) => sectionObserver.observe(element));
  }

  if (!form) return;

  const setFeedback = (message, isError = false) => {
    feedback.textContent = message;
    feedback.style.color = isError ? '#ffb4b4' : '#9fe8c7';
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const business = String(formData.get('business') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    if (!name || !business || !email || !message) {
      setFeedback('Please complete all fields before submitting.', true);
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFeedback('Please enter a valid email address.', true);
      return;
    }

    setFeedback('Thanks. Your message has been prepared for the ShopEase AI team.');
    form.reset();
  });
});
