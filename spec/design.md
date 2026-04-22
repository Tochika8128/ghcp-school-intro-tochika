# Design: 神山まるごと高専 紹介ページ（ガーリー版）

## 1. アーキテクチャ概要

完全な静的サイト構成。ビルド工程なし、Vanilla HTML/CSS/JS のみ。GitHub Pages の Branch deploy（`main` / root）で配信。

```
Browser ──HTTP GET──▶ GitHub Pages (main/root)
   │
   ├─ index.html (構造 + インラインSVG)
   ├─ assets/css/style.css (デザイントークン + レイアウト + アニメ)
   ├─ assets/js/main.js (ナビ + Observer + News描画)
   └─ assets/data/news.json (動的データ)
```

### コンポーネント分割（論理）

| 層 | 責務 | 実装 |
|---|---|---|
| Markup | セマンティック構造 / SVGモチーフ配置 | `index.html` |
| Style | カラートークン / レイアウト / レスポンシブ / アニメ | `style.css` |
| Behavior | ハンバーガー / フェード / News fetch+描画 | `main.js` |
| Data | お知らせデータ | `news.json` |

## 2. ファイル構成 / 命名

```
.
├── index.html
├── .nojekyll
├── README.md
├── spec/
│   ├── requirements.md
│   ├── design.md
│   └── tasks.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── data/news.json
    └── img/                  # 空（SVGはインライン）
```

- パスはすべて**相対パス**（`./assets/...`）。Pages のサブパス公開に対応。

## 3. HTML 構造（`index.html`）

```html
<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>神山まるごと高専 紹介（非公式ファンメイド）</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Quicksand:wght@500;700&family=Noto+Sans+JP:wght@400;700&family=Caveat&display=swap">
  <link rel="stylesheet" href="./assets/css/style.css" />
</head>
<body>
  <header class="site-header"> ... </header>
  <main>
    <section id="hero" class="hero"> ... </section>
    <section id="about" class="section"> ... </section>
    <section id="features" class="section"> ... </section>
    <section id="campus" class="section"> ... </section>
    <section id="admissions" class="section"> ... </section>
    <section id="news" class="section"> ... </section>
    <section id="contact" class="section"> ... </section>
  </main>
  <footer class="site-footer"> ... </footer>
  <script src="./assets/js/main.js" defer></script>
</body>
</html>
```

### セマンティクス指針

- 各セクションは `<section aria-labelledby="...">` + `<h2 id="...">`
- ナビは `<nav aria-label="メイン">`
- ハンバーガー: `<button aria-label="メニューを開く" aria-expanded="false" aria-controls="nav-overlay">`
- オーバーレイメニュー: `<div id="nav-overlay" hidden>`

## 4. CSS 設計（`style.css`）

### 4.1 デザイントークン

```css
:root {
  --pink-100: #fff5fb;
  --pink-300: #ffd1e8;
  --pink-500: #ff8ec1;
  --accent-purple: #b388eb;
  --accent-mint: #c8f4e1;
  --text: #5a3a4f;
  --text-muted: #8a6a7f;
  --radius-lg: 24px;
  --radius-pill: 999px;
  --shadow-soft: 0 8px 24px rgba(255, 142, 193, 0.18);
  --font-heading: 'Quicksand', 'Noto Sans JP', sans-serif;
  --font-body: 'Noto Sans JP', sans-serif;
  --font-script: 'Caveat', cursive;
  --container: 1100px;
}
```

### 4.2 レイアウト方針

- モバイルファースト。`@media (min-width: 768px)` でデスクトップへ
- 主要グリッドは `display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));`
- セクション余白は `padding-block: clamp(48px, 8vw, 96px);`

### 4.3 アニメーション

```css
.fade-up { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
.fade-up.is-visible { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .fade-up { opacity: 1; transform: none; transition: none; }
  * { scroll-behavior: auto !important; }
}
```

### 4.4 コントラスト確保

- 本文は `--text:#5a3a4f` を `--pink-100` 上で使用（コントラスト比 ≈ 9:1、AA合格）
- ピンク背景上の白文字は使わない（CTAは `--accent-purple` + 白文字で 4.5:1 以上を確保）

## 5. JavaScript 設計（`main.js`）

### 5.1 モジュール構成（IIFE / 単一ファイル内に分離）

```js
(() => {
  initHamburger();
  initScrollFade();
  initNews();
})();
```

### 5.2 ハンバーガー

- ボタン click で `aria-expanded` をトグル、`#nav-overlay` の `hidden` を切替
- オーバーレイ内 `<a>` クリック時、メニューを閉じる
- `Escape` キーで閉じる

### 5.3 スクロールフェード

```js
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.15 });
document.querySelectorAll('.fade-up').forEach(el => io.observe(el));
```

- `prefers-reduced-motion` 時は CSS 側で初期表示扱いになるため JS 側で特別処理は不要。

### 5.4 News 描画

```js
async function initNews() {
  const list = document.querySelector('#news-list');
  try {
    const res = await fetch('./assets/data/news.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const items = await res.json();
    if (!items.length) { list.innerHTML = '<p>現在お知らせはありません。</p>'; return; }
    list.innerHTML = items.map(renderCard).join('');
  } catch (err) {
    list.innerHTML = '<p>お知らせを取得できませんでした。</p>';
  }
}
```

- `renderCard` は `textContent` 相当のエスケープを行う（`escapeHtml` ヘルパで XSS 対策）
- `tag` `title` `body` `date` の不足時は安全に空表示

## 6. データ契約: `news.json`

要件 §7 を参照。配列ルート、各要素は `{date, tag, title, body}`。

## 7. シーケンス図

### 7.1 初回ロード

```mermaid
sequenceDiagram
  participant B as Browser
  participant P as GitHub Pages
  B->>P: GET /
  P-->>B: index.html
  B->>P: GET style.css
  B->>P: GET main.js
  B->>P: GET news.json
  P-->>B: 200 + JSON
  B->>B: render News cards
  B->>B: IntersectionObserver で fade-up
```

### 7.2 ハンバーガー

```mermaid
sequenceDiagram
  actor U as User(Mobile)
  participant H as Hamburger Btn
  participant O as Overlay
  U->>H: tap
  H->>O: hidden=false / aria-expanded=true
  U->>O: tap link
  O->>O: hidden=true
  O->>B: scroll to #section
```

## 8. エラー処理マトリクス

| ID | 失敗 | 検出 | 対応 | UX |
|---|---|---|---|---|
| E-01 | `news.json` HTTP error | `res.ok === false` | catch でフォールバック描画 | 「お知らせを取得できませんでした」 |
| E-02 | JSON parse 失敗 | try/catch | 同上 | 同上 |
| E-03 | 配列が空 | `items.length === 0` | 案内文 | 「現在お知らせはありません」 |
| E-04 | JS 無効 | `<noscript>` | News 内の静的フォールバック表示 | 「JS有効で最新情報を取得できます」 |
| E-05 | フォント取得失敗 | font-display: swap | システムフォントへフォールバック | レイアウト維持 |

## 9. テスト戦略

### 9.1 手動検証チェックリスト

- [ ] ローカル `python3 -m http.server 8080` で 200 OK
- [ ] DevTools 375px / 768px / 1280px で表示確認
- [ ] ナビ各リンクで対応セクションへスクロール
- [ ] ハンバーガー開閉、Escape で閉じる
- [ ] News カードが 4〜6 件描画
- [ ] `news.json` をリネームして 404 → フォールバック表示
- [ ] DevTools Rendering → Emulate `prefers-reduced-motion: reduce` でアニメ抑制
- [ ] Lighthouse Accessibility ≥ 90

### 9.2 コントラスト確認

- 主要文字色の組み合わせを WebAIM Contrast Checker 相当で確認

## 10. セキュリティ考慮

- 外部入力は `news.json`（同一オリジン）のみだが、描画時は `escapeHtml` で XSS 防止
- `mailto:` 以外の外部リンクは `rel="noopener noreferrer" target="_blank"`
- インライン `<script>` 不使用（Pages のため CSP は強制しないが将来追加しやすく）

## 11. デプロイ設計

1. `test` ブランチで実装 → PR → `main` マージ
2. GitHub Settings → Pages: **Deploy from a branch / Branch: `main` / Folder: `/ (root)`**
3. `.nojekyll` により `_` で始まるファイルが将来増えても無視されない
4. 公開URL: `https://Tochika8128.github.io/ghcp-school-intro-tochika/`

## 12. オープン事項（要決定 → 推奨採用）

| # | 事項 | 推奨 |
|---|---|---|
| Q1 | README 上書き | ガーリー版へ全面書き換え |
| Q2 | 地図実装 | (B) 静的SVGプレースホルダ |
| Q3 | デプロイ運用 | `test` で実装→PR→`main` マージ |
