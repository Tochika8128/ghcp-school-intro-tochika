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
