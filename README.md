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
