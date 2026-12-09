/* ==========================================================================
   Bondar Avto — Interactive Behavior
   Mobile drawer, FAQ accordions, symptom pre-fill, Viber/Telegram handoff
   ========================================================================== */

(function () {
  const PHONE_E164 = '+380988830591';
  const PHONE_DIGITS = '380988830591';

  // 1. Mobile Navigation Drawer
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // 2. FAQ Accordions
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // 3. Symptom Pill -> Scroll to Booking & Pre-fill Issue
  const issueField = document.querySelector('#booking-issue');
  document.querySelectorAll('[data-symptom]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const symptomText = pill.getAttribute('data-symptom');
      if (issueField && symptomText) {
        issueField.value = symptomText;
        issueField.focus({ preventScroll: true });
      }
    });
  });

  // Also check ?symptom=... query parameter when navigating from inner pages
  const params = new URLSearchParams(window.location.search);
  const querySymptom = params.get('symptom');
  if (querySymptom && issueField) {
    issueField.value = querySymptom;
  }

  // 4. Messenger Booking Form (Telegram / Viber handoff, ready for bot/email later)
  const bookingForm = document.querySelector('[data-booking-form]');
  if (bookingForm) {
    const buildMessage = () => {
      const name = (bookingForm.querySelector('#booking-name')?.value || '').trim();
      const car = (bookingForm.querySelector('#booking-car')?.value || '').trim();
      const issue = (bookingForm.querySelector('#booking-issue')?.value || '').trim();

      const parts = ['Доброго дня! Хочу записатися на СТО Bondar Avto (Красилів).'];
      if (name) parts.push(`Ім'я: ${name}`);
      if (car) parts.push(`Авто: ${car}`);
      if (issue) parts.push(`Питання / послуга: ${issue}`);
      return parts.join('\n');
    };

    bookingForm.querySelectorAll('[data-send-via]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const channel = btn.getAttribute('data-send-via');
        const text = encodeURIComponent(buildMessage());

        if (channel === 'telegram') {
          window.open(`https://t.me/${PHONE_E164}?text=${text}`, '_blank', 'noopener');
        } else if (channel === 'viber') {
          window.location.href = `viber://chat?number=%2B${PHONE_DIGITS}&draft=${text}`;
        }
      });
    });
  }
})();
