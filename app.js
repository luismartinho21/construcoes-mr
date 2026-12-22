/* Construções MR — Interactive Behavior */
(function () {
  'use strict';

  // Header scroll shadow
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Project Lightbox
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxDesc) return;
      lightboxImg.src = card.dataset.img || '';
      lightboxImg.alt = card.dataset.title || '';
      lightboxTitle.textContent = card.dataset.title || '';
      lightboxDesc.textContent = card.dataset.desc || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Privacy Policy Modal
  const privacyModal = document.getElementById('privacy-modal');
  const privacyClose = document.getElementById('privacy-close');
  document.querySelectorAll('[data-open-privacy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!privacyModal) return;
      privacyModal.classList.add('open');
      privacyModal.setAttribute('aria-hidden', 'false');
    });
  });

  function closePrivacy() {
    if (!privacyModal) return;
    privacyModal.classList.remove('open');
    privacyModal.setAttribute('aria-hidden', 'true');
  }

  if (privacyClose) privacyClose.addEventListener('click', closePrivacy);
  if (privacyModal) {
    privacyModal.addEventListener('click', (e) => {
      if (e.target === privacyModal) closePrivacy();
    });
  }

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closePrivacy();
    }
  });

  // Contact Form validation + mailto handoff
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusEl.className = 'form-status';
      statusEl.textContent = '';

      const nome = form.nome.value.trim();
      const email = form.email.value.trim();
      const telefone = form.telefone.value.trim();
      const servico = form.servico.value;
      const mensagem = form.mensagem.value.trim();
      const consent = form.consentimento.checked;
      const honeypot = form.website_url ? form.website_url.value.trim() : '';

      if (honeypot) return; // Basic spam honeypot

      if (!nome || !email || !mensagem) {
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Por favor, preencha o nome, o email e a mensagem.';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.className = 'form-status error';
        statusEl.textContent = 'Por favor, indique um endereço de email válido.';
        return;
      }

      if (!consent) {
        statusEl.className = 'form-status error';
        statusEl.textContent = 'É necessário aceitar a política de privacidade para enviar o pedido.';
        return;
      }

      const subject = encodeURIComponent(`Pedido de orçamento — ${servico || 'Contacto via website'}`);
      const bodyLines = [
        `Nome: ${nome}`,
        `Email: ${email}`,
        telefone ? `Telefone: ${telefone}` : null,
        `Tipo de serviço: ${servico || 'Não especificado'}`,
        '',
        'Mensagem:',
        mensagem
      ].filter(Boolean).join('\n');

      const mailtoUrl = `mailto:marcorodrigues91982@gmail.com?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;

      statusEl.className = 'form-status success';
      statusEl.innerHTML = `Pedido validado. A abrir o seu cliente de email para enviar para <strong>marcorodrigues91982@gmail.com</strong>. Se preferir, pode também ligar diretamente para <a href="tel:+351927757815" style="text-decoration:underline;font-weight:600;">927 757 815</a>.`;
      window.location.href = mailtoUrl;
    });
  }
})();
