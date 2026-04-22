// Kamiyama Fan-made Intro — interactions
(() => {
  'use strict';

  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hamburger
  const burger = document.getElementById('hamburger');
  const navMobile = document.getElementById('navMobile');
  if (burger && navMobile) {
    const close = () => {
      burger.setAttribute('aria-expanded', 'false');
      navMobile.hidden = true;
    };
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      navMobile.hidden = open;
    });
    navMobile.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  }

  // Fade-up on scroll
  const targets = document.querySelectorAll('.section, .card, .timeline__item, .gallery__item, .adm-card, .news-item, .facts li, .campus-points li');
  targets.forEach(el => el.classList.add('fade-up'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.classList.add('is-in'));
  }

  // News rendering
  const list = document.getElementById('newsList');
  if (list) {
    fetch('assets/data/news.json', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(items => {
        const frag = document.createDocumentFragment();
        items.forEach(n => {
          const li = document.createElement('li');
          li.className = 'news-item fade-up';
          li.innerHTML = `
            <div>
              <span class="news-item__date">${escapeHtml(n.date)}</span>
              <span class="news-item__tag">${escapeHtml(n.tag)}</span>
            </div>
            <h3 class="news-item__title">${escapeHtml(n.title)}</h3>
            <p class="news-item__body">${escapeHtml(n.body)}</p>
          `;
          frag.appendChild(li);
        });
        list.appendChild(frag);
        // observe newly added
        if ('IntersectionObserver' in window) {
          const io2 = new IntersectionObserver((entries) => {
            entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io2.unobserve(e.target); } });
          }, { threshold: 0.12 });
          list.querySelectorAll('.news-item').forEach(el => io2.observe(el));
        } else {
          list.querySelectorAll('.news-item').forEach(el => el.classList.add('is-in'));
        }
      })
      .catch(() => {
        list.innerHTML = '<li class="news-item is-in"><p class="news-item__body">お知らせの読み込みに失敗しました。</p></li>';
      });
  }

  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }
})();
(() => {
  'use strict';

  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      hamburger.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.section, .features__item, .timeline__item, .gallery__item, .news__item, .sns__btn');
  reveals.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));

  // News
  const newsList = document.getElementById('news-list');
  if (newsList) {
    fetch('assets/data/news.json')
      .then((r) => r.ok ? r.json() : Promise.reject(r.status))
      .then((items) => {
        newsList.innerHTML = items.map((n) => `
          <li class="news__item reveal">
            <div class="news__meta">
              <span>${n.date}</span>
              <span class="news__category">${n.category}</span>
            </div>
            <h3 class="news__title">${n.title}</h3>
            <p class="news__excerpt">${n.excerpt}</p>
          </li>
        `).join('');
        newsList.querySelectorAll('.reveal').forEach((el) => io.observe(el));
      })
      .catch(() => {
        newsList.innerHTML = '<li class="news__item">お知らせを読み込めませんでした。</li>';
      });
  }
})();
