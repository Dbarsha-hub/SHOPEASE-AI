document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const animatedSections = document.querySelectorAll('.reveal-up');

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
