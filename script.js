document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('.theme-toggle-icon') : null;
  const chatWidget = document.getElementById('chat-widget');
  const chatFab = document.getElementById('chat-fab');
  const chatClose = document.getElementById('chat-close');
  const chatPanel = document.getElementById('chat-panel');
  const chatBody = document.getElementById('chat-body');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const quickActionButtons = document.querySelectorAll('.chat-chip[data-action]');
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

  const chatResponses = {
    'Check Inventory': 'Your inventory is healthy. 12 products are running low on stock.',
    'View Sales Insights': 'Monthly sales increased by 12% compared to last month.',
    'Customer Support': 'I can help answer common customer questions and automate responses.',
    'Book Demo': 'Please leave your contact details and our team will reach out.',
    'Pricing Information': 'Starter Plan: ₹499/month, Business Plan: ₹999/month.',
  };

  const formatTime = (date = new Date()) => date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const scrollChatToBottom = () => {
    if (!chatBody) return;
    chatBody.scrollTop = chatBody.scrollHeight;
  };

  const createMessage = (role, text, timestamp = formatTime()) => {
    const wrapper = document.createElement('div');
    wrapper.className = `chat-message ${role}`;

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;

    const meta = document.createElement('div');
    meta.className = 'chat-meta-line';

    const name = document.createElement('span');
    name.textContent = role === 'user' ? 'You' : 'ShopEase AI Assistant';

    const time = document.createElement('time');
    time.textContent = timestamp;

    meta.append(name, time);
    wrapper.append(bubble, meta);
    return wrapper;
  };

  const createTypingIndicator = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'chat-message bot';

    const typing = document.createElement('div');
    typing.className = 'chat-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';

    const meta = document.createElement('div');
    meta.className = 'chat-meta-line';
    meta.innerHTML = '<span>ShopEase AI Assistant</span><time>Typing...</time>';

    wrapper.append(typing, meta);
    return wrapper;
  };

  const openChat = () => {
    if (!chatWidget || !chatPanel || !chatFab) return;
    chatWidget.classList.add('is-open');
    chatPanel.setAttribute('aria-hidden', 'false');
    chatFab.setAttribute('aria-expanded', 'true');
    if (chatInput) {
      window.setTimeout(() => chatInput.focus(), 100);
    }
    scrollChatToBottom();
  };

  const closeChat = () => {
    if (!chatWidget || !chatPanel || !chatFab) return;
    chatWidget.classList.remove('is-open');
    chatPanel.setAttribute('aria-hidden', 'true');
    chatFab.setAttribute('aria-expanded', 'false');
  };

  const handleChatAction = (actionText) => {
    openChat();
    const userMessage = createMessage('user', actionText);
    chatBody.appendChild(userMessage);
    const typing = createTypingIndicator();
    chatBody.appendChild(typing);
    scrollChatToBottom();

    window.setTimeout(() => {
      typing.remove();
      const responseText = chatResponses[actionText] || 'I can help with inventory, sales, customers, demos, or pricing.';
      chatBody.appendChild(createMessage('bot', responseText));
      scrollChatToBottom();
    }, 900);
  };

  if (chatFab) {
    chatFab.addEventListener('click', () => {
      if (chatWidget.classList.contains('is-open')) {
        closeChat();
      } else {
        openChat();
      }
    });
  }

  if (chatClose) {
    chatClose.addEventListener('click', closeChat);
  }

  quickActionButtons.forEach((button) => {
    button.addEventListener('click', () => handleChatAction(button.dataset.action || ''));
  });

  if (chatForm && chatInput && chatBody) {
    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const message = chatInput.value.trim();
      if (!message) return;

      openChat();
      chatBody.appendChild(createMessage('user', message));
      chatInput.value = '';

      const typing = createTypingIndicator();
      chatBody.appendChild(typing);
      scrollChatToBottom();

      window.setTimeout(() => {
        typing.remove();
        const normalized = message.toLowerCase();
        let response = 'Thanks for your message. I can help with inventory, sales insights, customer support, demos, or pricing.';

        if (normalized.includes('inventory')) {
          response = chatResponses['Check Inventory'];
        } else if (normalized.includes('sales') || normalized.includes('revenue')) {
          response = chatResponses['View Sales Insights'];
        } else if (normalized.includes('support') || normalized.includes('customer')) {
          response = chatResponses['Customer Support'];
        } else if (normalized.includes('demo')) {
          response = chatResponses['Book Demo'];
        } else if (normalized.includes('pricing') || normalized.includes('plan')) {
          response = chatResponses['Pricing Information'];
        }

        chatBody.appendChild(createMessage('bot', response));
        scrollChatToBottom();
      }, 900);
    });

    chatInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeChat();
      }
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
