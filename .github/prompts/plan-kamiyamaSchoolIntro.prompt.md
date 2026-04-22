# Plan: 神山まるごと高専 紹介ページ（ガーリー版）

シングルページの静的サイトを新規作成します。パステル×ピンクのふんわり優しいUIに、ハート・桜・リボンのSVGモチーフを散りばめ、7セクション構成。News はJSONから動的描画、モバイルはハンバーガー、スクロールでフェードイン。GitHub Pages は `main / root` で公開します。非公式ファンメイドであることをHero/フッターに明記します。

## Steps

1. **基礎ファイル**（並列可）: `.nojekyll` と `assets/data/news.json`（ダミー4-6件）を作成
2. **HTML骨組み**: `index.html` に固定ヘッダ + 7セクション（Hero / About / 学びの特色 / キャンパス・寮 / 入試 / News / アクセス）+ フッタをセマンティックHTMLで配置
3. **CSS**: `assets/css/style.css` に `:root` カラートークン（`--pink-100/300/500`, `--accent-purple`, `--accent-mint` など）、Quicksand + Noto Sans JP + Caveat、角丸大・ピンクtint影、SVGモチーフ装飾、レスポンシブ、`.is-visible` フェードアップ、`prefers-reduced-motion` 対応
4. **JS**: `assets/js/main.js` にハンバーガー、IntersectionObserver、`news.json` fetch → カード描画
5. **README更新**: `README.md` を「ガーリー版」の説明・公開URL・差し替え手順に書き換え
6. **公開準備**: ローカル検証後、`main` にマージ → Settings → Pages で `Deploy from a branch (main / root)` を設定

## デザイン（決定済）

- カラー: `#fff5fb` `#ffd1e8` `#ff8ec1` `#b388eb` `#c8f4e1` / 文字 `#5a3a4f`
- フォント: Quicksand（見出し）/ Noto Sans JP（本文）/ Caveat（手書きアクセント）
- モチーフ: ハート / 桜小花 / リボン（すべてインラインSVG）
- 画像素材は不要（SVG・絵文字で代用）

## セクション内容

1. **Hero**: キャッチ「テクノロジー×アートで、未来をデザインする学校。」/ サブコピー / CTA「学校を知る」「お問い合わせ」/ 注意書きバッジ「非公式ファンメイド」
2. **About**: 神山まるごと高専の概要（徳島県神山町・15歳から5年制・全寮制）+ ミッションカード3枚
3. **学びの特色**: テクノロジー / デザイン / 起業家精神 の3カードグリッド + アイコン
4. **キャンパス・寮ライフ**: 4枚タイル（自然/建築/寮/コミュニティ）、SVGイラスト
5. **入試情報**: タイムライン風（出願→1次→2次→合格）/ 募集要項リンク（外部・公式へ）
6. **News**: `assets/data/news.json` から fetch、カード描画（date/tag/title/body）
7. **アクセス・お問い合わせ**: 住所・最寄り・地図プレースホルダ / mailto リンク
- フッター: コピーライト、非公式注意、公式サイトへのリンク

## ヘッダ / ナビ

- 固定ヘッダ、ロゴ（テキスト+ハートSVG）
- ナビ: About / 学び / キャンパス / 入試 / News / Contact
- モバイル: ハンバーガー → 全画面オーバーレイメニュー（ふんわりピンク）

## 想定ファイル

```
.
├── index.html               # 全セクション + 固定ヘッダ + フッタ
├── assets/
│   ├── css/style.css        # :rootカラートークン / ガーリー演出 / レスポンシブ
│   ├── js/main.js           # ハンバーガー / IntersectionObserver / news.json fetch
│   ├── data/news.json       # ダミーお知らせ 4-6件
│   └── img/                 # （初期は空。SVGはinlineで配置）
├── .nojekyll
└── README.md                # 既存を「ガーリー版」へ書き換え
```

## Verification

1. `python3 -m http.server 8080` で `http://localhost:8080/` 表示、各セクションへナビが正しくスクロール
2. DevTools モバイル幅375pxでハンバーガー開閉、レイアウト崩れなし
3. ネットワークタブで `style.css` `main.js` `news.json` がすべて 200、News カードが描画される
4. `prefers-reduced-motion: reduce` でフェード演出が抑制される
5. パステル背景上の本文コントラストが WCAG AA（4.5:1）を満たす
6. 公開後 `https://Tochika8128.github.io/ghcp-school-intro-tochika/` で同等動作

## Decisions

- 単一ページ構成、画像素材なし（SVG/絵文字代用）
- 公式情報を参考にした**ダミー文言**を使用し、Hero/フッターに「非公式ファンメイド」注意書きを明記
- 公開は Branch deploy（ビルド不要）
- 機能は最小限（ハンバーガー/フェード/News描画のみ）。FAQ・フォーム・多言語は対象外

## Further Considerations

1. 既存READMEは旧「ネオン・サイバーポップ版」前提の記述。今回上書き更新でよいか？（推奨: ガーリー版の内容に置き換え）
2. アクセス地図は (A) OpenStreetMap iframe / (B) 静的SVGプレースホルダのどちらにしますか？（推奨: B でシンプルに）
3. 現在は `test` ブランチ。Pages公開のため `main` にマージする運用でよいか？（推奨: 一旦 `test` で実装→PR→`main` にマージ）
