import { type CollectionEntry, getCollection } from 'astro:content';

/**
 * 公開する記事を返す。
 * 本番ビルドでは `draft: true` の記事を除外し、開発サーバー（astro dev）では下書きも含める。
 */
export async function getPublishedPosts(): Promise<CollectionEntry<'blog'>[]> {
	return getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
}
