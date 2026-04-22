# 神山まるごと高専 紹介ページ（非公式ファンメイド・ガーリー版）

パステル × ピンクのガーリーなデザインで作った、徳島県・神山町の私立高等専門学校「神山まるごと高専」のファンメイド紹介サイトです。素の HTML / CSS / JS のみで構築し、GitHub Pages で公開します。

> ⚠️ 本サイトは学習目的の**非公式ファンメイドサイト**であり、神山まるごと高専の公式サイトではありません。掲載情報はダミーやイメージを多く含みます。最新かつ正確な情報は [公式サイト](https://kamiyama.ac.jp/) をご参照ください。

## 公開URL

- https://Tochika8128.github.io/ghcp-school-intro-tochika/

（Pages 設定後にアクセス可能になります）

## ページ構成

- 固定ヘッダ（PCはナビ / モバイルはハンバーガー）
- Hero（キャッチ + CTA + 非公式バッジ）
- About（学校概要 + ミッションカード3枚）
- 学びの特色（テクノロジー / デザイン / 起業家精神）
- キャンパス・寮ライフ（4枚のSVGタイル）
- 入試の流れ（タイムライン + 公式サイトへのリンク）
- News（`news.json` を fetch して動的描画）
- アクセス・お問い合わせ（住所 / SVG地図プレースホルダ / mailto）
- フッタ（非公式注意 + 公式サイトリンク）

## ローカルプレビュー

ビルド不要。任意の静的ファイルサーバで配信できます。

```bash
python3 -m http.server 8080
# → http://localhost:8080/
```

## ファイル構成

```
.
├── index.html              # 全セクションを含む単一ページ
├── assets/
│   ├── css/style.css       # トークン / レイアウト / アニメ
│   ├── js/main.js          # ハンバーガー / fade-up / news 描画
│   ├── data/news.json      # お知らせのダミーデータ
│   └── img/                # 初期は空（SVG はインライン）
├── .nojekyll               # GitHub Pages で Jekyll を無効化
├── spec/                   # 仕様（requirements / design / tasks）
└── README.md
```

## GitHub Pages 公開手順

1. リポジトリの **Settings → Pages** を開く
2. **Source** を `Deploy from a branch` に設定
3. **Branch** を `main` / `/ (root)` に設定して **Save**
4. しばらく待つと `https://Tochika8128.github.io/ghcp-school-intro-tochika/` で公開されます

## コンテンツの差し替え方

### 文言

- `index.html` を直接編集してください。
- セクションは `<section id="...">` ごとに分かれています。

### お知らせ（News）

- `assets/data/news.json` を編集してください。配列ルートで、各要素は次の形式です。

```json
{
  "date": "2026-04-10",
  "tag": "イベント",
  "title": "オープンキャンパス開催のお知らせ",
  "body": "5月の開催概要をご案内します。"
}
```

- `date` は `YYYY-MM-DD`
- `tag` は任意の文字列（例: お知らせ / イベント / 入試）
- 件数の目安は 4〜6 件

JSON を編集したら、コミット前に検証することをおすすめします。

```bash
python3 -m json.tool assets/data/news.json > /dev/null
```

### カラー / フォント

`assets/css/style.css` 冒頭の `:root` の CSS 変数を変更してください。

```css
:root {
  --pink-100: #fff5fb;
  --pink-300: #ffd1e8;
  --pink-500: #ff8ec1;
  --accent-purple: #b388eb;
  --accent-mint: #c8f4e1;
  --text: #5a3a4f;
}
```

## デザインメモ

- カラー: パステルピンク `#fff5fb` / `#ffd1e8` / `#ff8ec1` × アクセント `#b388eb` / `#c8f4e1`
- フォント: 見出し Quicksand、本文 Noto Sans JP、手書きアクセント Caveat（Google Fonts）
- モチーフ: ハート / 桜小花 / リボン（インラインSVG）
- アニメ: `IntersectionObserver` によるフェードアップ、`prefers-reduced-motion` で抑制

## アクセシビリティ

- 本文コントラストは WCAG AA（4.5:1）以上を目標
- ハンバーガーには `aria-label` / `aria-expanded` / `aria-controls` を付与
- スキップリンクで本文にジャンプ可能
- `prefers-reduced-motion: reduce` でアニメ抑制

## 仕様ドキュメント

- 要件: [spec/requirements.md](spec/requirements.md)
- 設計: [spec/design.md](spec/design.md)
- タスク: [spec/tasks.md](spec/tasks.md)

## ライセンス / 注意

- このサイトは学校を応援する有志による**非公式ファンメイド**です。
- 公式ロゴ・写真は使用せず、SVG / 絵文字で代用しています。文言はダミーを多く含みます。
- 公式情報は必ず [公式サイト](https://kamiyama.ac.jp/) でご確認ください。
# 神山まるごと高専 紹介ページ（非公式・ファンメイド）

ビビッド × ネオン・サイバーポップなデザインで作った、徳島県・神山町の私立高等専門学校「神山まるごと高専」のファンメイド紹介サイトです。素の HTML / CSS / JS のみで構築し、GitHub Pages で公開しています。

> ⚠️ 本サイトは学習目的のファンメイドサイトであり、神山まるごと高専の公式サイトではありません。掲載情報はダミーやイメージを多く含みます。最新かつ正確な情報は [公式サイト](https://kamiyama.ac.jp/) をご参照ください。

## ローカルプレビュー

ビルド不要。任意の静的ファイルサーバで配信できます。

```bash
python3 -m http.server 8080
# → http://localhost:8080/
```

## ファイル構成

```
.
├── index.html              # 全セクションを含む単一ページ
├── assets/
│   ├── css/style.css       # ベース・ネオン演出・レスポンシブ
│   ├── js/main.js          # ハンバーガー / fade-up / news 描画
│   └── data/news.json      # お知らせのダミーデータ
├── .nojekyll               # GitHub Pages で Jekyll を無効化
└── README.md
```

## GitHub Pages 公開手順

1. リポジトリの **Settings → Pages** を開く
2. **Source** を `Deploy from a branch` に設定
3. **Branch** を `main` / `/ (root)` に設定して **Save**
4. しばらく待つと `https://<owner>.github.io/<repo>/` で公開されます

## コンテンツの差し替え

- 文章: `index.html` を直接編集
- ニュース: `assets/data/news.json` を編集（`date` / `tag` / `title` / `body`）
- 画像: `assets/img/` を作成して配置し、`index.html` の SVG を `<img>` 等に置き換え
- カラー / フォント: `assets/css/style.css` 冒頭の `:root` の CSS 変数を変更

## デザインメモ

- カラー: マゼンタ `#ff2d87` × シアン `#00e5ff` × ライム `#a6ff3d` × ディープ `#0a0420`
- フォント: 見出し Anton / Bebas Neue、本文 Noto Sans JP（Google Fonts）
- 演出: ネオングロー、conic-gradient、SVG スパークル、`prefers-reduced-motion` 配慮
