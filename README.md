# KAMIYAMA BOOST — 神山まるごと高専 ファン紹介ページ（非公式）

ビビッド／ネオン・サイバーポップなテーマで「神山まるごと高専」を紹介する1ページ構成のファンサイトです。素のHTML/CSS/JSのみで作られており、ビルド不要で GitHub Pages から公開できます。

> ⚠️ 本サイトは学校とは無関係のファンメイドです。文章・画像はすべてイメージで、正確な情報は [公式サイト](https://kamiyama.ac.jp/) をご確認ください。

## ファイル構成

```
.
├── index.html
├── .nojekyll
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   ├── data/news.json
│   └── img/favicon.svg
└── README.md
```

## ローカルプレビュー

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## GitHub Pages で公開する手順

1. このリポジトリを `main` ブランチに push
2. GitHub のリポジトリ画面 → **Settings** → **Pages**
3. **Source** を `Deploy from a branch` に設定
4. **Branch** を `main` / `/ (root)` に設定して **Save**
5. しばらく待つと `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

## カスタマイズ

- 文言: `index.html` の各セクションを直接編集
- お知らせ: `assets/data/news.json` のJSONを編集（`date`, `category`, `title`, `excerpt`）
- カラー / フォント: `assets/css/style.css` 冒頭の `:root` のCSS変数を変更
- 画像: 現状はSVG＋グラデーションのプレースホルダ。差し替えたい場合は `assets/img/` に画像を置き、`gallery__ph` を `<img>` に置換してください

## ライセンス / クレジット

- フォント: Google Fonts (Bebas Neue, Anton, Noto Sans JP)
- 「神山まるごと高専」は実在の学校名ですが、本サイトとは一切関係がありません
