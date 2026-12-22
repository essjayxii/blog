## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## 記事

- 記事は `src/content/blog/` に Markdown か MDX で置く。ファイル名が URL になるので、英小文字とハイフンで付ける。
- frontmatter は `title`、`description`、`pubDate` が必須。`updatedDate`、`heroImage`、`draft` は任意（定義は `src/content.config.ts`）。
- 新しい記事は `draft: true` を付けて下書きとして作る。ユーザーが公開を指示したら、この行を削除する。
- 下書きは本番では記事ページ、一覧、RSS、サイトマップのどれにも出ない。`astro dev` では表示され、一覧に「【下書き】」が付く。
- 記事の一覧を扱うコードは、`getCollection('blog')` を直接呼ばず、`src/utils/posts.ts` の `getPublishedPosts()` を使う（直接呼ぶと下書きが公開される）。
- 下書きでもファイルは公開リポジトリに push されると誰でも読める。公開したくない内容は書かない。

## Git

### コミットの運用

- ユーザーが明示的に指示するまで、`git commit` も `git push` も実行しない。作業は未コミットのまま残し、ユーザーが差分を確認できるようにする。
- コミットは `/commit` で依頼される。`/commit` は push しない。
- `main` への push は Cloudflare Workers Builds による本番デプロイになる。push は別途、明示的に依頼されたときだけ行う。
- 履歴の書き換え（`rebase`、`commit --amend`、`filter-branch`、force push）は、依頼されたときだけ行う。
- フックを回避する `--no-verify` は使わない。

### コミットメッセージ（Conventional Commits）

形式: `<type>(<scope>): <説明>`（scope は省略可）

- 説明は日本語で、末尾に句点を付けない。
- 型は次のとおり。
  - `post`: ブログ記事の追加・更新（`src/content/blog/`）
  - `feat`: サイトの機能追加・見た目の変更
  - `fix`: 不具合の修正
  - `docs`: README や AGENTS.md などの文書
  - `style`: 動作に影響しない整形
  - `refactor`: 動作を変えない内部の整理
  - `perf`: パフォーマンス改善
  - `test`: テスト
  - `build`: ビルド、依存関係、`package.json` や `wrangler.jsonc`
  - `ci`: CI の設定
  - `chore`: 上記に当てはまらない雑務
  - `revert`: 取り消し
- 破壊的変更は型の後ろに `!` を付け、フッターに `BREAKING CHANGE:` を書く。
- コミットは `commitlint`（husky の `commit-msg` フック）で検査される。
- 過去のコミットは書き換えない。この規約は今後のコミットから適用する。
