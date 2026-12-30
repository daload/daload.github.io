/* David Lopez portfolio — Lumen / Slate interactions.
   Theme + reveal + Formspree handling, plus pointer aurora and card tilt. */

/* Theme, reveal and small shared helpers for all concept styles. */
(() => {
  'use strict';

  const html = document.documentElement;
  const KEY = 'pf-theme';

  const isDark = () => html.dataset.theme === 'dark';

  const syncToggles = () => {
    const dark = isDark();
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(dark));
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      const label = button.querySelector('[data-theme-label]');
      if (label) {
        const fallback = dark ? 'Light' : 'Dark';
        const darkLabel = label.dataset.darkLabel || button.dataset.darkLabel || fallback;
        const lightLabel = label.dataset.lightLabel || button.dataset.lightLabel || fallback;
        label.textContent = dark ? darkLabel : lightLabel;
      }
    });
  };

  const setTheme = (theme, persist = true) => {
    if (theme === 'dark') html.dataset.theme = 'dark';
    else delete html.dataset.theme;
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (_) { /* storage can be unavailable */ }
    }
    syncToggles();
    window.dispatchEvent(new CustomEvent('pf-theme', { detail: { theme } }));
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    event.preventDefault();
    setTheme(isDark() ? 'light' : 'dark');
  });

  syncToggles();

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.PF = { reduceMotion, setTheme, isDark };

  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-in'));
    } else {
      html.classList.add('motion-ready');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
      reveals.forEach((el) => observer.observe(el));
    }
  }

  /* Shared honest Formspree form handling. Each concept only styles the states. */
  const form = document.getElementById('contactForm');
  if (!form) return;

  const status = document.getElementById('form-status');
  const button = document.getElementById('sendMessageButton');
  const buttonLabel = button.querySelector('[data-button-label]') || button.querySelector('.btn-label');
  const fields = ['name', 'email', 'subject', 'message'].map((id) => document.getElementById(id));
  const EMAIL_FALLBACK = ' Please try again, or email david.l.adell11@gmail.com.';

  form.noValidate = true;

  const messageFor = (field) => {
    const value = field.value.trim();
    if (!value) {
      if (field.id === 'name') return 'Enter your name.';
      if (field.id === 'email') return 'Enter your email.';
      if (field.id === 'subject') return 'Enter a subject.';
      return 'Enter your message.';
    }
    if (field.id === 'email' && !field.validity.valid) return 'Enter a valid email address.';
    return '';
  };

  const setError = (field, message) => {
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  };

  const validateField = (field) => {
    const message = messageFor(field);
    setError(field, message);
    return !message;
  };

  const clearStatus = () => {
    if (!status) return;
    status.textContent = '';
    status.className = 'form-status';
  };

  fields.forEach((field) => {
    if (!field) return;
    field.addEventListener('input', () => {
      clearStatus();
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearStatus();

    const invalid = fields.filter((field) => field && !validateField(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const originalLabel = buttonLabel ? buttonLabel.textContent : '';
    button.disabled = true;
    if (buttonLabel) buttonLabel.textContent = 'Sending…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        form.reset();
        fields.forEach((field) => field && setError(field, ''));
        if (status) {
          status.className = 'form-status success';
          status.textContent = 'Thanks — your message has been sent.';
        }
      } else {
        let detail = '';
        try {
          const data = await response.json();
          if (Array.isArray(data.errors) && data.errors.length) {
            detail = ' ' + data.errors.map((error) => error.message).filter(Boolean).join(' ');
          }
        } catch (_) {
          // Response was not JSON.
        }
        if (status) {
          status.className = 'form-status';
          status.textContent = `Something went wrong sending your message.${detail}${EMAIL_FALLBACK}`;
        }
      }
    } catch (_) {
      if (status) {
        status.className = 'form-status';
        status.textContent = `Something went wrong sending your message.${EMAIL_FALLBACK}`;
      }
    } finally {
      button.disabled = false;
      if (buttonLabel) buttonLabel.textContent = originalLabel;
    }
  });
})();

(() => {
  'use strict';
  const reduce = window.PF && window.PF.reduceMotion;

  if (reduce) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      const max = 5.5;
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--ry', `${(px * max).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${(-py * max).toFixed(2)}deg`);
        card.classList.add('tilting');
      });
      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--rx');
        card.style.removeProperty('--ry');
        card.classList.remove('tilting');
      });
    });

    let raf = 0;
    window.addEventListener('pointermove', (event) => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        document.documentElement.style.setProperty('--mx', x.toFixed(3));
        document.documentElement.style.setProperty('--my', y.toFixed(3));
      });
    }, { passive: true });
  }
})();
