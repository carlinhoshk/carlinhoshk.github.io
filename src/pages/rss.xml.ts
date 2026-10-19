import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getPosts } from '../lib/blog';

export async function GET(context: APIContext) {
	const posts = await getPosts();
	return rss({
		title: `${SITE.title} · Blog`,
		description: SITE.description,
		site: context.site!,
		customData: '<language>pt-br</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
		})),
	});
}
