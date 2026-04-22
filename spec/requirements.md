# Requirements: 神山まるごと高専 紹介ページ（ガーリー版）

## 1. 概要

神山まるごと高専（徳島県神山町・15歳から5年制・全寮制）を紹介する**非公式ファンメイド**のシングルページ静的サイトを新規作成する。パステル×ピンクのガーリーUIで7セクション構成。GitHub Pages（`main` / root）で公開する。

## 2. ステークホルダー / ペルソナ

- **訪問者A（中学生・保護者）**: 学校概要を短時間で把握したい
- **訪問者B（教育関係者）**: 学びの特色や入試の流れを確認したい
- **運用者（リポジトリオーナー）**: README手順に従いコンテンツを差し替えたい

## 3. スコープ

### In Scope

- シングルページ（`index.html`）+ 固定ヘッダ + 7セクション + フッタ
- レスポンシブ対応（モバイル375px〜デスクトップ）
- ハンバーガーメニュー / スクロールフェードイン / News動的描画
- GitHub Pages（Branch deploy / `main` root）

### Out of Scope

- バックエンド、フォーム送信、検索、多言語化、FAQ
- ビルドツール（Vite/Webpack 等）、フレームワーク
- 画像素材（SVG / 絵文字で代用）

## 4. 機能要件（EARS Notation）

### 4.1 ページ構成 / ナビゲーション

- **REQ-NAV-01 (Ubiquitous)**: THE SYSTEM SHALL `index.html` 上に固定ヘッダ・7セクション（Hero / About / 学びの特色 / キャンパス・寮 / 入試 / News / アクセス）・フッタを配置する。
- **REQ-NAV-02 (Event-driven)**: WHEN ユーザーがナビゲーションリンクをクリックする, THE SYSTEM SHALL 対応するセクションへスムーズスクロールで遷移する。
- **REQ-NAV-03 (State-driven)**: WHILE ビューポート幅が 768px 未満である, THE SYSTEM SHALL ナビをハンバーガーアイコンに切替え、タップで全画面オーバーレイメニューを表示する。
- **REQ-NAV-04 (Event-driven)**: WHEN オーバーレイメニュー内のリンクがタップされる, THE SYSTEM SHALL メニューを閉じ、対象セクションへスクロールする。

### 4.2 Hero

- **REQ-HERO-01**: THE SYSTEM SHALL Hero に「テクノロジー×アートで、未来をデザインする学校。」のキャッチ、サブコピー、CTAボタン2つ（「学校を知る」「お問い合わせ」）、および「非公式ファンメイド」バッジを表示する。

### 4.3 About / 特色 / キャンパス / 入試 / アクセス

- **REQ-ABOUT-01**: THE SYSTEM SHALL About セクションに学校概要（徳島県神山町・15歳から5年制・全寮制）と3枚のミッションカードを表示する。
- **REQ-FEAT-01**: THE SYSTEM SHALL 学びの特色セクションに「テクノロジー / デザイン / 起業家精神」の3カードグリッドをアイコン付きで表示する。
- **REQ-CAMP-01**: THE SYSTEM SHALL キャンパス・寮ライフセクションに4枚のSVGタイル（自然 / 建築 / 寮 / コミュニティ）を表示する。
- **REQ-ADMS-01**: THE SYSTEM SHALL 入試情報セクションに「出願→1次→2次→合格」のタイムラインと、外部公式サイトへの募集要項リンクを表示する。
- **REQ-ACC-01**: THE SYSTEM SHALL アクセスセクションに住所・最寄り情報、SVG地図プレースホルダ、`mailto:` リンクを表示する。

### 4.4 News（動的描画）

- **REQ-NEWS-01 (Event-driven)**: WHEN ページが読み込まれる, THE SYSTEM SHALL `assets/data/news.json` を fetch し、各エントリ（`date` / `tag` / `title` / `body`）をカード描画する。
- **REQ-NEWS-02 (Unwanted)**: IF `news.json` の取得が失敗する, THEN THE SYSTEM SHALL News セクション内にフォールバックメッセージ（例: 「お知らせを取得できませんでした」）を表示し、ページ全体は破綻させない。

### 4.5 アニメーション / アクセシビリティ

- **REQ-ANIM-01 (Event-driven)**: WHEN セクションがビューポートに進入する, THE SYSTEM SHALL `IntersectionObserver` で `.is-visible` を付与しフェードアップ演出を行う。
- **REQ-A11Y-01 (State-driven)**: WHILE ユーザーが `prefers-reduced-motion: reduce` を指定している, THE SYSTEM SHALL フェード/スクロール演出を抑制する。
- **REQ-A11Y-02 (Ubiquitous)**: THE SYSTEM SHALL パステル背景上の本文コントラストを WCAG AA（4.5:1）以上に保つ。
- **REQ-A11Y-03**: THE SYSTEM SHALL ハンバーガー等の操作要素に `aria-label` / `aria-expanded` を付与する。

### 4.6 非公式表記

- **REQ-DISC-01 (Ubiquitous)**: THE SYSTEM SHALL Hero（バッジ）とフッタの両方で「非公式ファンメイド」である旨と、公式サイトへのリンクを明示する。

### 4.7 デプロイ

- **REQ-DEP-01**: THE SYSTEM SHALL リポジトリルートに `.nojekyll` を配置し、`main` ブランチ root を Pages 公開元にできる構成にする。
- **REQ-DEP-02**: THE SYSTEM SHALL 公開URL `https://Tochika8128.github.io/ghcp-school-intro-tochika/` で同等動作する（相対パス使用）。

## 5. 非機能要件

| ID | カテゴリ | 要件 |
|---|---|---|
| NFR-01 | パフォーマンス | 初回表示で取得するアセットは HTML / CSS / JS / news.json / Google Fonts のみ。総転送量 500KB 以下を目標 |
| NFR-02 | ブラウザ対応 | 最新版 Chrome / Edge / Safari / Firefox |
| NFR-03 | 保守性 | カラーは `:root` CSS カスタムプロパティに集約 |
| NFR-04 | コード品質 | フレームワーク不使用、Vanilla HTML/CSS/JS のみ |
| NFR-05 | ライセンス/権利 | 公式ロゴ・写真は使用しない。文言はダミー |

## 6. デザイントークン（決定済）

- カラー: `--pink-100:#fff5fb` / `--pink-300:#ffd1e8` / `--pink-500:#ff8ec1` / `--accent-purple:#b388eb` / `--accent-mint:#c8f4e1` / `--text:#5a3a4f`
- フォント: Quicksand（見出し）/ Noto Sans JP（本文）/ Caveat（手書きアクセント）
- モチーフ: ハート / 桜小花 / リボン（インラインSVG）

## 7. データモデル: `news.json`

```json
[
  {
    "date": "2026-04-10",
    "tag": "イベント",
    "title": "オープンキャンパス開催のお知らせ",
    "body": "5月の開催概要をご案内します。"
  }
]
```

- `date`: ISO 8601 (YYYY-MM-DD)
- `tag`: 文字列（例: お知らせ / イベント / 入試）
- `title`: 文字列（必須）
- `body`: 文字列（必須、200字程度まで）
- 件数: 4〜6 件

## 8. エッジケース / 失敗ケース

| ID | ケース | 期待動作 |
|---|---|---|
| EC-01 | `news.json` 404 | フォールバック文言を表示（REQ-NEWS-02） |
| EC-02 | `news.json` 配列が空 | 「現在お知らせはありません」を表示 |
| EC-03 | JS 無効環境 | Hero〜アクセスは閲覧可能。News はフォールバック静的文言 |
| EC-04 | 画面 320px 幅 | 横スクロール無し、文字折返しで読める |
| EC-05 | `prefers-reduced-motion` | フェード/スクロールアニメ抑制 |
| EC-06 | Pages サブパス公開 | 相対パス参照で 200 を返す |

## 9. 受入基準（Acceptance Criteria）

1. `python3 -m http.server 8080` でローカル表示でき、ナビ各リンクが対応セクションへスクロールする
2. DevTools モバイル幅 375px でハンバーガーが開閉し、レイアウトが崩れない
3. ネットワークタブで `style.css` `main.js` `news.json` がすべて 200、News カードが 4〜6 件描画される
4. `prefers-reduced-motion: reduce` でフェードが抑制される
5. パステル背景上の本文コントラストが WCAG AA（4.5:1）以上
6. 公開後 `https://Tochika8128.github.io/ghcp-school-intro-tochika/` で同等動作する

## 10. 想定ファイル

```
.
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── data/news.json
│   └── img/                 # 初期は空（SVGはinline）
├── .nojekyll
└── README.md                # ガーリー版へ書き換え
```

## 11. Confidence Score

**90% (High)** — デザイン・スコープ・公開方法すべて決定済。要件は明確でテスト可能。
