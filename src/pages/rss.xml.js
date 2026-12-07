import rss from '@astrojs/rss'
import { posts } from '../assets/data/blog'
import { SITE_TITLE, SITE_DESCRIPTION } from '@/consts'

export async function GET(context) {
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site,
    items: posts.map(post => ({
      title: post.title,
      description: post.excerpt,
      pubDate: new Date(post.date),
      link: `/blog/${post.slug}/`,
      author: post.author,
      categories: [post.category]
    })),
    customData: `<language>en-us</language>`,
    stylesheet: '/rss-styles.xsl'
  })
}
