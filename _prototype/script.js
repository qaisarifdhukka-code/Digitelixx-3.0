(() => {
  const d = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Direction-Aware Sticky Header */
  const header = d.getElementById('siteHeader');
  const svcMenu = d.getElementById('svcMenu');
  const mobileMenu = d.getElementById('mobileMenu');
  let lastY = scrollY;
  const updateHeader = () => {
    const y = scrollY;
    header.classList.toggle('is-stuck', y > 30);
    const keepVisible =
      y <= 200 ||
      svcMenu.classList.contains('open') ||
      !mobileMenu.hidden ||
      header.contains(d.activeElement);
    if (keepVisible) {
      header.classList.remove('is-hidden');
    } else if (y > lastY + 6) {
      header.classList.add('is-hidden');
    } else if (y < lastY - 4) {
      header.classList.remove('is-hidden');
    }
    lastY = y;
  };
  updateHeader();
  addEventListener('scroll', updateHeader, { passive: true });

  /* 2. Services Dropdown (hover + click + keyboard ARIA sync) */
  const svcBtn = svcMenu.querySelector('.menu-btn');
  const setSvcMenu = (open) => {
    svcMenu.classList.toggle('open', open);
    svcBtn.setAttribute('aria-expanded', String(open));
    if (open) header.classList.remove('is-hidden');
  };
  svcBtn.addEventListener('click', () => {
    svcMenu.classList.remove('is-closing');
    setSvcMenu(!svcMenu.classList.contains('open'));
  });
  svcMenu.addEventListener('mouseenter', () => {
    if (!svcMenu.classList.contains('is-closing')) svcBtn.setAttribute('aria-expanded', 'true');
  });
  svcMenu.addEventListener('mouseleave', () => {
    svcMenu.classList.remove('is-closing');
    if (!svcMenu.classList.contains('open')) svcBtn.setAttribute('aria-expanded', 'false');
  });
  d.addEventListener('click', (e) => {
    if (!svcMenu.contains(e.target)) setSvcMenu(false);
  });

  /* 3. Mobile Drawer with Focus Management & Focus Trap */
  const burger = d.getElementById('burger');
  const getFocusable = (root) => [...root.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];

  const setMobile = (open) => {
    mobileMenu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    d.body.classList.toggle('menu-open', open);
    if (open) {
      const first = getFocusable(mobileMenu)[0];
      if (first) first.focus();
    } else if (d.activeElement && mobileMenu.contains(d.activeElement)) {
      burger.focus();
    }
  };
  const closeMobile = () => {
    if (!mobileMenu.hidden) setMobile(false);
  };

  burger.addEventListener('click', () => setMobile(mobileMenu.hidden));
  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMobile));
  matchMedia('(min-width: 1081px)').addEventListener('change', (e) => {
    if (e.matches) closeMobile();
  });

  d.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (svcMenu.classList.contains('open')) {
        setSvcMenu(false);
        svcBtn.focus();
      }
      closeMobile();
      return;
    }
    if (e.key === 'Tab' && !mobileMenu.hidden) {
      const focusables = [burger, ...getFocusable(mobileMenu)];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && d.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && d.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* 4. Services Accordion (hover + scroll-hover + click + deep-linking) */
  const acc = d.getElementById('acc');
  const accItems = [...d.querySelectorAll('.acc-item')];
  const openService = (targetItem) => {
    if (!targetItem || targetItem.classList.contains('is-open')) return;
    accItems.forEach((item) => {
      const isOpen = item === targetItem;
      item.classList.toggle('is-open', isOpen);
      item.querySelector('.acc-btn').setAttribute('aria-expanded', String(isOpen));
      item.querySelector('.acc-go').tabIndex = isOpen ? 0 : -1;
    });
  };
  accItems.forEach((item) => {
    item.querySelector('.acc-btn').addEventListener('click', () => openService(item));
    item.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'touch') openService(item);
    });
  });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let pointerX = -1, pointerY = -1, pointerReady = false, accHoverRaf = 0;
    addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerReady = true;
    }, { passive: true });
    addEventListener('scroll', () => {
      if (!pointerReady || accHoverRaf) return;
      accHoverRaf = requestAnimationFrame(() => {
        accHoverRaf = 0;
        const rect = acc.getBoundingClientRect();
        if (pointerY < rect.top || pointerY > rect.bottom || pointerX < rect.left || pointerX > rect.right) return;
        const hovered = d.elementFromPoint(pointerX, pointerY)?.closest('.acc-item');
        if (hovered) openService(hovered);
      });
    }, { passive: true });
  }
  d.querySelectorAll('[data-service]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.dataset.service);
      if (accItems[idx]) openService(accItems[idx]);
      if (svcMenu.contains(trigger)) {
        svcMenu.classList.add('is-closing');
        if (d.activeElement && svcMenu.contains(d.activeElement)) d.activeElement.blur();
      }
      setSvcMenu(false);
    });
  });

  /* 5. FAQ Accordion (single-open toggleable) */
  const faqItems = [...d.querySelectorAll('.faq-item')];
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-btn');
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((row) => {
        const active = row === item && willOpen;
        row.classList.toggle('is-open', active);
        row.querySelector('.faq-btn').setAttribute('aria-expanded', String(active));
      });
    });
  });

  /* 6. Pre-select Project Type from Service / Case Study Links */
  const form = d.getElementById('contactForm');
  d.querySelectorAll('[data-select-type]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.dataset.selectType;
      if (form.type && [...form.type.options].some((opt) => opt.value === value)) {
        form.type.value = value;
      }
    });
  });

  /* 7. Statement Smooth Scroll Scrub + Interactive Proof Popovers */
  const chipIcons = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a5 5 0 0 1-.5-9.97A6.5 6.5 0 0 1 21 11.5a4 4 0 0 1-3.5 7.5Z"/></svg>'
  };
  const st = d.getElementById('statement');
  const words = [];
  const hlGroups = [];
  const addWords = (text, parent, minOp = 0.24) => {
    text.split(/(\s+)/).forEach((tok) => {
      if (!tok) return;
      if (/^\s+$/.test(tok)) {
        parent.appendChild(d.createTextNode(' '));
        return;
      }
      const span = d.createElement('span');
      span.className = 'w';
      span.textContent = tok;
      parent.appendChild(span);
      words.push({ el: span, chip: null, minOp });
    });
  };
  const frag = d.createDocumentFragment();
  [...st.childNodes].forEach((node) => {
    if (node.nodeType === 3) {
      addWords(node.textContent, frag, 0.24);
    } else if (node.classList && node.classList.contains('hl')) {
      const group = d.createElement('span');
      group.className = node.className;
      group.tabIndex = 0;
      group.setAttribute('role', 'button');
      group.setAttribute('aria-expanded', 'false');
      if (node.dataset.chip) group.dataset.chip = node.dataset.chip;

      addWords(node.textContent, group, 0.34);

      const chip = d.createElement('span');
      chip.className = 'chip';
      chip.setAttribute('aria-hidden', 'true');
      chip.innerHTML = chipIcons[node.dataset.chip] || '';
      const last = group.lastElementChild;
      const nowrap = d.createElement('span');
      nowrap.className = 'nw';
      group.replaceChild(nowrap, last);
      nowrap.append(last, chip);
      words[words.length - 1].chip = chip;

      if (node.dataset.proof) {
        const tip = d.createElement('span');
        tip.className = 'hl-tip';
        tip.setAttribute('role', 'tooltip');
        const title = d.createElement('strong');
        title.textContent = node.dataset.proof;
        const desc = d.createElement('span');
        desc.textContent = node.dataset.detail || '';
        tip.append(title, desc);
        group.appendChild(tip);
      }

      hlGroups.push(group);
      frag.appendChild(group);
    } else {
      frag.appendChild(node.cloneNode(true));
    }
  });
  st.replaceChildren(frag);

  const placeTip = (group) => {
    const tip = group.querySelector('.hl-tip');
    if (!tip) return;
    tip.style.transition = 'none';
    tip.style.setProperty('--tx', '0px');
    const r = tip.getBoundingClientRect();
    const pad = 16;
    let dx = 0;
    if (r.left < pad) dx = pad - r.left;
    else if (r.right > innerWidth - pad) dx = innerWidth - pad - r.right;
    tip.style.setProperty('--tx', `${Math.round(dx)}px`);
    void tip.offsetWidth;
    tip.style.transition = '';
  };
  const closeTips = (except = null) => {
    hlGroups.forEach((g) => {
      const keep = g === except && !g.classList.contains('tip-open');
      g.classList.toggle('tip-open', keep);
      g.setAttribute('aria-expanded', String(keep));
      if (keep) placeTip(g);
    });
  };
  hlGroups.forEach((g) => {
    g.addEventListener('mouseenter', () => placeTip(g));
    g.addEventListener('focus', () => placeTip(g));
    g.addEventListener('click', (e) => {
      e.stopPropagation();
      closeTips(g);
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeTips(g);
      }
    });
  });
  d.addEventListener('click', () => closeTips());
  d.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeTips();
  });

  const stStage = d.getElementById('statementStage');
  const servicesSec = d.getElementById('services');
  let lastProgress = -1;
  let lastCurtain = -1;
  let paintRaf = 0;
  const paint = () => {
    paintRaf = 0;
    const vh = innerHeight;
    const stageRect = stStage.getBoundingClientRect();
    const svcRect = servicesSec.getBoundingClientRect();

    const progress = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.65 - stageRect.top) / (vh * 0.78)));
    if (Math.abs(progress - lastProgress) >= 0.004 || lastProgress === -1) {
      lastProgress = progress;
      const total = words.length;
      const windowSize = 4;
      const cursor = progress * (total + windowSize);
      words.forEach((w, idx) => {
        const local = reduce ? 1 : Math.min(1, Math.max(0, (cursor - idx) / windowSize));
        const op = w.minOp + (1 - w.minOp) * local;
        w.el.style.setProperty('--wo', op.toFixed(3));
        if (w.chip) w.chip.classList.toggle('on', local > 0.65);
      });
    }

    const curtain = reduce ? 0 : Math.min(1, Math.max(0, (vh - svcRect.top) / vh));
    if (Math.abs(curtain - lastCurtain) >= 0.004 || lastCurtain === -1) {
      lastCurtain = curtain;
      stStage.style.setProperty('--curtain', curtain.toFixed(3));
      if (curtain > 0.08) closeTips();
    }
  };
  const queuePaint = () => {
    if (!paintRaf) paintRaf = requestAnimationFrame(paint);
  };
  paint();
  addEventListener('scroll', queuePaint, { passive: true });
  addEventListener('resize', queuePaint, { passive: true });

  /* 8. Section Reveal on Scroll */
  const reveals = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* 9. Hero Glass Panes Parallax */
  if (!reduce && matchMedia('(pointer: fine)').matches) {
    const glass = d.getElementById('glass');
    let raf = 0, mx = 0, my = 0;
    addEventListener('pointermove', (e) => {
      mx = (e.clientX / innerWidth - 0.5) * 2;
      my = (e.clientY / innerHeight - 0.5) * 2;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          glass.style.setProperty('--px', mx.toFixed(3));
          glass.style.setProperty('--py', my.toFixed(3));
          raf = 0;
        });
      }
    }, { passive: true });
  }

  /* 10. Contact Form Validation, Auto-Resize & Mailto Dispatch */
  const note = d.getElementById('formNote');
  const markInvalid = (el, invalid) => el.closest('.field')?.classList.toggle('is-invalid', invalid);
  [form.name, form.email, form.message].forEach((el) => {
    el.addEventListener('input', () => markInvalid(el, false));
  });
  form.message.addEventListener('input', () => {
    form.message.style.height = 'auto';
    form.message.style.height = `${form.message.scrollHeight}px`;
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const msg = (data.get('message') || '').toString().trim();
    const type = (data.get('type') || 'Website').toString();
    const timeline = (data.get('timeline') || 'Flexible / Exploring').toString();
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    markInvalid(form.name, !name);
    markInvalid(form.email, !okEmail);
    markInvalid(form.message, !msg);

    if (!name || !okEmail || !msg) {
      note.className = 'form-note err';
      note.textContent = 'Please add your name, a valid email and a short note about your project.';
      (!name ? form.name : !okEmail ? form.email : form.message).focus();
      return;
    }

    const subject = `New project enquiry: ${type}`;
    const body = `Name: ${name}\nEmail: ${email}\nProject type: ${type}\nTimeline: ${timeline}\n\n${msg}`;
    note.className = 'form-note ok';
    note.textContent = 'Thanks! Opening your email client to send this enquiry to our team.';
    location.href = `mailto:hello@digitelixx.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* 11. Dynamic Footer Year */
  d.getElementById('yr').textContent = new Date().getFullYear();
})();
