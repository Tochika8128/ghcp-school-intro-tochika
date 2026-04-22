# Tasks: 神山まるごと高専 紹介ページ（ガーリー版）

進行管理用の実装タスク。各タスクは小さく、検証可能な単位に分割。`[ ]` を `[x]` に更新して進捗を管理する。

## Phase A: 基礎ファイル（並列可）

- [ ] **T-A1**: `.nojekyll` をリポジトリルートに作成（空ファイル）
  - 完了条件: ファイルが存在し 0 バイト
  - 依存: なし
  - 関連要件: REQ-DEP-01

- [ ] **T-A2**: `assets/data/news.json` を作成（ダミー 4〜6 件）
  - 完了条件: 配列ルート、各要素に `date / tag / title / body` を含む有効JSON
  - 依存: なし
  - 関連要件: REQ-NEWS-01, データモデル §7

- [ ] **T-A3**: `assets/img/.gitkeep` を作成（空ディレクトリ保持）
  - 完了条件: ディレクトリがGitに追跡される
  - 依存: なし

## Phase B: HTML 骨組み

- [ ] **T-B1**: `index.html` の head（meta / title / fonts / css link）を作成
  - 関連要件: REQ-DEP-02（相対パス）

- [ ] **T-B2**: 固定ヘッダ + ナビ + ハンバーガーボタン + オーバーレイメニューのマークアップ
  - 完了条件: `aria-label` `aria-expanded` `aria-controls` 付与済
  - 関連要件: REQ-NAV-01〜04, REQ-A11Y-03

- [ ] **T-B3**: Hero セクション（キャッチ / サブコピー / CTA×2 / 非公式バッジ）
  - 関連要件: REQ-HERO-01, REQ-DISC-01

- [ ] **T-B4**: About セクション（概要 + ミッションカード3枚）
  - 関連要件: REQ-ABOUT-01

- [ ] **T-B5**: 学びの特色セクション（テクノロジー/デザイン/起業家精神 3カード + SVGアイコン）
  - 関連要件: REQ-FEAT-01

- [ ] **T-B6**: キャンパス・寮ライフセクション（4枚SVGタイル: 自然/建築/寮/コミュニティ）
  - 関連要件: REQ-CAMP-01

- [ ] **T-B7**: 入試情報セクション（タイムライン + 公式リンク）
  - 関連要件: REQ-ADMS-01

- [ ] **T-B8**: News セクション（`#news-list` コンテナ + `<noscript>` フォールバック）
  - 関連要件: REQ-NEWS-01, EC-03

- [ ] **T-B9**: アクセス・お問い合わせセクション（住所 / SVG地図プレースホルダ / mailto）
  - 関連要件: REQ-ACC-01

- [ ] **T-B10**: フッタ（コピーライト / 非公式注意 / 公式サイトリンク）
  - 関連要件: REQ-DISC-01

- [ ] **T-B11**: ハート / 桜 / リボン のインラインSVGモチーフ配置
  - 完了条件: 装飾SVGに `aria-hidden="true"` 付与

## Phase C: CSS

- [ ] **T-C1**: `:root` カラートークン / フォント変数 / 共通変数を定義（design §4.1）
  - 関連要件: NFR-03

- [ ] **T-C2**: ベース（reset / typography / container / 共通ボタン .btn）
- [ ] **T-C3**: ヘッダ + ナビ + ハンバーガー + オーバーレイメニューのスタイル
  - 関連要件: REQ-NAV-03
- [ ] **T-C4**: 各セクション（Hero / About / 特色 / キャンパス / 入試 / News / アクセス / フッタ）のスタイル
- [ ] **T-C5**: レスポンシブ（モバイル → 768px → 1100px ブレークポイント）
- [ ] **T-C6**: `.fade-up` / `.is-visible` + `prefers-reduced-motion` 対応
  - 関連要件: REQ-ANIM-01, REQ-A11Y-01
- [ ] **T-C7**: コントラスト確認（主要組み合わせを WCAG AA 達成）
  - 関連要件: REQ-A11Y-02, NFR

## Phase D: JavaScript

- [ ] **T-D1**: `main.js` のIIFEスケルトン + `escapeHtml` ヘルパ
- [ ] **T-D2**: `initHamburger()`（toggle / Escape / リンククリックで閉）
  - 関連要件: REQ-NAV-03, REQ-NAV-04
- [ ] **T-D3**: `initScrollFade()`（IntersectionObserver）
  - 関連要件: REQ-ANIM-01
- [ ] **T-D4**: `initNews()`（fetch / 描画 / フォールバック / 空配列対応）
  - 関連要件: REQ-NEWS-01, REQ-NEWS-02, EC-01〜03

## Phase E: README / ドキュメント

- [ ] **T-E1**: `README.md` を「ガーリー版」へ書き換え
  - 内容: 概要 / 公開URL / ローカル起動手順 / コンテンツ差し替え手順（`news.json` / 文言） / 非公式注意 / ライセンス
  - 関連要件: Q1 推奨採用

## Phase F: ローカル検証

- [ ] **T-F1**: `python3 -m http.server 8080` で起動 → トップ200確認
- [ ] **T-F2**: ナビ各リンクのスクロール確認
- [ ] **T-F3**: モバイル幅375pxでハンバーガー / オーバーレイ動作確認
- [ ] **T-F4**: ネットワークタブで `style.css` `main.js` `news.json` が200、Newsカード描画確認
- [ ] **T-F5**: `news.json` を一時的にリネームし 404 → フォールバック表示確認
- [ ] **T-F6**: DevTools Rendering で `prefers-reduced-motion: reduce` を有効化、アニメ抑制確認
- [ ] **T-F7**: コントラスト主要組み合わせを確認（AA 達成）
- [ ] **T-F8**: Lighthouse Accessibility ≥ 90

## Phase G: 公開準備

- [ ] **T-G1**: 変更を `test` ブランチへコミット
- [ ] **T-G2**: `main` への Pull Request 作成（spec三点へのリンク含む）
- [ ] **T-G3**: マージ後、Settings → Pages を `Deploy from a branch / main / root` に設定
- [ ] **T-G4**: 公開URL `https://Tochika8128.github.io/ghcp-school-intro-tochika/` での動作確認
  - 関連要件: REQ-DEP-02

## 依存関係グラフ（要点）

```
T-A1, T-A2, T-A3 ──┐
T-B1〜B11 ─────────┼──▶ T-C1〜C7 ──▶ T-D1〜D4 ──▶ T-E1 ──▶ T-F1〜F8 ──▶ T-G1〜G4
                   │
（A群はBに先行不要、並列可）
```

## リスクと緩和

| リスク | 影響 | 緩和 |
|---|---|---|
| Pages サブパスでの相対パス崩れ | 404 多発 | すべて `./` 始まりで統一、絶対パス禁止 |
| Google Fonts ブロック環境 | フォント崩れ | `font-display: swap` + システムフォントフォールバック |
| `news.json` の手書きJSON破損 | News 全滅 | T-F4/F5 で必ず検証、PR前に `python -m json.tool` で検証 |
| 公式素材の誤利用 | 権利侵害 | 画像不使用 / SVG・絵文字のみ、文言はダミー、非公式表記 |

## 完了の定義（DoD）

- すべての Acceptance Criteria（requirements §9）を満たす
- spec三点（requirements / design / tasks）が最終状態
- `main` にマージされ Pages で公開、URL でアクセス可能
