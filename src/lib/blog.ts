import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Posts publicados, do mais novo para o mais antigo. Rascunhos só aparecem no `npm run dev`. */
export async function getPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body = ''): number {
	const words = body.split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

export function tagSlug(tag: string): string {
	return tag
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

export type Tag = { slug: string; name: string; count: number };

/** Tags agrupadas pelo slug (então "Linux" e "linux" viram uma só), mais usadas primeiro. */
export function getTags(posts: Post[]): Tag[] {
	const tags = new Map<string, Tag>();
	for (const post of posts) {
		for (const name of post.data.tags) {
			const slug = tagSlug(name);
			const tag = tags.get(slug) ?? { slug, name: name.toLowerCase(), count: 0 };
			tag.count++;
			tags.set(slug, tag);
		}
	}
	return [...tags.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

const dateFmt = new Intl.DateTimeFormat('pt-BR', {
	day: 'numeric',
	month: 'short',
	year: 'numeric',
	timeZone: 'UTC',
});

/** "16 jan 2026" */
export function formatDate(date: Date): string {
	return dateFmt.format(date).replace(/\./g, '').replaceAll(' de ', ' ');
}
