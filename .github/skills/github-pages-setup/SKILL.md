---
name: github-pages-setup
description: "GitHub Pagesサイトを構築・公開・検証するための手順。Use when: GitHub Pages, Pages settings, Deploy from a branch, GitHub Actions deployment, Jekyll, custom domain, CNAME, 404, base path troubleshooting."
argument-hint: "対象リポジトリ名、公開方式(Branch or Actions)、必要ならカスタムドメインを指定"
user-invocable: true
---

# GitHub Pages Setup

GitHub Pagesの公開設定を、初期設定から検証まで一貫して実施するためのSkillです。

## When to Use
- 新規にGitHub Pagesを公開したい
- Branch公開とActions公開のどちらを使うか判断したい
- Jekyll利用可否を決めたい
- カスタムドメインを設定したい
- 404やアセットパス崩れを切り分けたい

## Inputs
- Repository: `<owner>/<repo>`
- Site type: `project site` または `user/organization site`
- Deployment mode: `Deploy from a branch` または `GitHub Actions`
- Optional custom domain: `example.com`

## Procedure
1. 公開方式を決める
- シンプルな静的サイトなら `Deploy from a branch` を優先
- ビルド工程やフレームワークが必要なら `GitHub Actions` を選択

2. サイト種別を確認する
- `project site`: URLは `https://<owner>.github.io/<repo>/`
- `user/organization site`: リポジトリ名は通常 `<owner>.github.io`、URLは `https://<owner>.github.io/`

3. Branch公開を設定する (Deploy from a branch)
- Repository Settings -> Pages を開く
- Source を `Deploy from a branch` に設定
- Branch を通常 `main`、folder を `/ (root)` または `/docs` に設定して保存
- 公開待ち後、Pages URLで表示確認

4. Actions公開を設定する (GitHub Actions)
- Repository Settings -> Pages で Source を `GitHub Actions` に設定
- 利用フレームワークに応じたPages用workflowを作成
- workflow実行が成功したらPages URLで表示確認

5. Jekyllの扱いを決める
- Jekyllを使わない静的サイトで、先頭が`_`のディレクトリやファイルを配信したい場合は `.nojekyll` を配置
- Jekyllを使う場合はテーマと設定ファイルを整備

6. カスタムドメインを設定する (必要時)
- Pages設定のCustom domainにドメインを設定
- DNSを設定 (A/AAAA/CNAMEはドメイン構成に応じて選択)
- HTTPS強制オプションが有効化できるか確認
- `CNAME` ファイルの内容とPages設定値の一致を確認

7. 動作検証と受け入れ確認
- 主要ページが200で表示される
- CSS/JS/画像が404にならない
- `project site` ではアセット参照にリポジトリ名を含むベースパスを使用
- 反映遅延を考慮して再確認 (数分待って再読込)

## Decision Guide
- Branchで十分: ビルド不要、HTML/CSS/JSをそのまま公開
- Actionsが適切: SSGやビルド成果物のデプロイが必要
- `.nojekyll` が必要: Jekyllを使わず、`_`始まりのパスを配信したい
- カスタムドメイン優先: プロダクション用途やブランド統一が必要

## Troubleshooting Checklist
- PagesのSource設定が意図した方式になっているか
- 対象Branch/folderに公開対象ファイルがあるか
- デフォルトブランチ名変更後にPages設定が古いままになっていないか
- `project site` で絶対パス `/assets/...` を使っていて壊れていないか
- DNS伝播待ちの可能性を考慮したか

## Completion Criteria
- 公開URLでトップページと主要導線が正常表示
- ブラウザ開発者ツールで重大な404/JSエラーがない
- READMEに公開URLと運用手順が追記されている
- (カスタムドメイン時) HTTPS有効かつ証明書エラーなし

## References
- About GitHub Pages: https://docs.github.com/ja/pages/getting-started-with-github-pages/about-github-pages
- Creating a GitHub Pages site: https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site
- GitHub Pages and Jekyll: https://docs.github.com/ja/pages/setting-up-a-github-pages-site-with-jekyll/about-github-pages-and-jekyll
- Custom domains: https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site
