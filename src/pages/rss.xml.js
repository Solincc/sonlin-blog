import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = await getCollection('blog');
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => {
			const slug = post.id.replace(/^(zh|en)\//, '');
			const link = post.data.lang === 'en' ? `/en/blog/${slug}/` : `/blog/${slug}/`;
			return {
				...post.data,
				link,
			};
		}),
	});
}
