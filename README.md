# essjay

[essjay.dev](https://essjay.dev) のソースです。[Astro](https://astro.build) で作った静的なブログを、Cloudflare Workers の静的アセット配信で公開しています。

## 構成

| 役割 | 使っているもの |
| :-- | :-- |
| フレームワーク | Astro（公式のブログテンプレートがもと） |
| 記事 | Markdown / MDX（`src/content/blog/`） |
| ホスティング | Cloudflare Workers（静的アセット配信） |
| デプロイ | GitHub への push で Workers Builds が自動実行 |
| パッケージ管理 | pnpm |

## ディレクトリ

```text
├── public/               そのまま配信するファイル（favicon など）
├── src/
│   ├── assets/           ビルドで処理される画像・フォント
│   ├── components/       ヘッダー、フッターなど
│   ├── content/blog/     記事（Markdown / MDX）
│   ├── layouts/          記事のレイアウト
│   ├── pages/            ページ（トップ、About、記事一覧、404、RSS）
│   ├── utils/            公開する記事を選ぶ処理
│   ├── consts.ts         サイト名・説明・言語
│   └── content.config.ts 記事の frontmatter の定義
├── astro.config.mjs      Astro の設定（サイトの URL など）
└── wrangler.jsonc        Cloudflare の設定
```

## 開発

Node.js 22.23.4 以上と pnpm が必要です。コマンドはリポジトリのルートで実行します。

| コマンド | 内容 |
| :-- | :-- |
| `pnpm install` | 依存関係をインストールする |
| `pnpm dev` | 開発サーバーを `localhost:4321` で起動する（下書きも表示される） |
| `pnpm build` | 本番用のサイトを `dist/` に生成する |
| `pnpm preview` | ビルド結果を確認する |
| `pnpm exec wrangler dev` | `dist/` を Cloudflare と同じ設定で配信する（404 の動作の確認など） |

## 記事を書く

`src/content/blog/` に Markdown ファイルを追加します。ファイル名が URL になります（`hello.md` なら `/blog/hello/`）。

```md
---
title: '記事の題名'
description: '一行の説明'
pubDate: '2026-12-19'
---

本文
```

| 項目 | 必須 | 内容 |
| :-- | :-- | :-- |
| `title` | はい | 題名 |
| `description` | はい | 説明 |
| `pubDate` | はい | 公開日 |
| `updatedDate` | いいえ | 更新日。指定すると「最終更新日」が表示される |
| `heroImage` | いいえ | 記事上部の画像（`src/assets/` からの相対パス） |
| `draft` | いいえ | `true` にすると本番では公開されない |

`draft: true` の記事は、開発サーバーでは表示されます（一覧では題名の前に「【下書き】」が付く）。本番では、記事ページ、一覧、RSS、サイトマップのどれにも出ません。公開するときは、この行を削除するか `false` にします。

ただし、隠れるのはサイト上だけです。下書きでも push すると、公開リポジトリでは誰でも読めます。公開したくない内容はコミットしないでください。

## 公開

`main` ブランチに push すると、Cloudflare の Workers Builds が次を実行して公開します。**`main` への push はそのまま本番への反映です。**

- ビルド: `pnpm run build`
- デプロイ: `npx wrangler deploy`

`wrangler.jsonc` の `name` は、Cloudflare 側のプロジェクト名と一致させています。存在しない URL には、`dist/404.html` を返します。

## コミットの規約

[Conventional Commits](https://www.conventionalcommits.org/ja/) の形式です。説明は日本語で書きます。`commitlint` と `husky` がコミット時に検査します。

```text
<type>(<scope>): <説明>
```

型は、記事の追加・更新に使う `post` を加えた次の12種類です。

`post` `feat` `fix` `docs` `style` `refactor` `perf` `test` `build` `ci` `chore` `revert`

各型の使い分けや、コミットの運用ルールは [AGENTS.md](AGENTS.md) にあります。
