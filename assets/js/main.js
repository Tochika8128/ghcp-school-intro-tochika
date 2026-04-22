/* =========================================================
   神山まるごと高専 紹介サイト（非公式ファンメイド）
   Vanilla JS / IIFE
   ========================================================= */
(() => {
  'use strict';

  // ---------- Helpers ----------
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '';
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return escapeHtml(iso);
    return `${m[1]}.${m[2]}.${m[3]}`;
  }

  // ---------- Hamburger ----------
  function initHamburger() {
    const btn = document.getElementById('hamburger');
    const overlay = document.getElementById('nav-overlay');
    if (!btn || !overlay) return;

    const open = () => {
      overlay.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      btn.setAttribute('aria-label', 'メニューを閉じる');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      overlay.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-label', 'メニューを開く');
      document.body.style.overflow = '';
    };
    const toggle = () => {
      if (btn.getAttribute('aria-expanded') === 'true') close();
      else open();
    };

    btn.addEventListener('click', toggle);

    // overlay 内のリンク選択で閉じる
    overlay.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.closest('a')) {
        close();
      }
    });

    // Escape で閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        close();
        btn.focus();
      }
    });

    // 768px 以上にリサイズされたら強制クローズ
    const mql = window.matchMedia('(min-width: 768px)');
    const onChange = () => { if (mql.matches) close(); };
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange);
    } else if (typeof mql.addListener === 'function') {
      mql.addListener(onChange);
    }
  }

  // ---------- Scroll fade ----------
  function initScrollFade() {
    const targets = document.querySelectorAll('.fade-up');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

    targets.forEach((el) => io.observe(el));
  }

  // ---------- News ----------
  function renderNewsCard(item) {
    const date = formatDate(item && item.date);
    const tag = escapeHtml((item && item.tag) || '');
    const title = escapeHtml((item && item.title) || '（タイトル未設定）');
    const body = escapeHtml((item && item.body) || '');

    return `
      <article class="news-card">
        <div class="news-card__meta">
          <time datetime="${escapeHtml((item && item.date) || '')}">${date}</time>
          ${tag ? `<span class="news-card__tag">${tag}</span>` : ''}
        </div>
        <h3 class="news-card__title">${title}</h3>
        <p class="news-card__body">${body}</p>
      </article>
    `;
  }

  async function initNews() {
    const list = document.getElementById('news-list');
    if (!list) return;

    try {
      const res = await fetch('./assets/data/news.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const items = await res.json();
      if (!Array.isArray(items) || items.length === 0) {
        list.innerHTML = '<p class="news-list__empty">現在お知らせはありません。</p>';
        return;
      }
      list.innerHTML = items.map(renderNewsCard).join('');
    } catch (err) {
      list.innerHTML = '<p class="news-list__fallback">お知らせを取得できませんでした。しばらくたってからお試しください。</p>';
      // デバッグ向け
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[news] fetch failed:', err);
      }
    }
  }

  // ---------- Boot ----------
  function boot() {
    initHamburger();
    initScrollFade();
    initNews();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
