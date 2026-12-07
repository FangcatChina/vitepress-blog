import { createContentLoader } from 'vitepress'

interface Article {
  title: string
  description: string
  date: string
  url: string
  draft: boolean
}

export default createContentLoader<Article[]>('blog/**/*.md', {
  includeSrc: true,
  transform(posts) {
    return posts
      .filter((post) => {
        const url = post.url.replace(/\/$/, '')
        return url !== '/blog' && !post.frontmatter.draft
      })
      .map((post) => {
        const heading = post.src?.match(/^#\s+(.+)$/m)?.[1]?.trim()
        const title = post.frontmatter.title || heading || post.url.split('/').filter(Boolean).pop() || 'Untitled'

        return {
          title,
          description: post.frontmatter.description || '',
          date: post.frontmatter.date || '',
          url: post.url,
          draft: false
        }
      })
      .sort((a, b) => {
        if (a.date && b.date) return b.date.localeCompare(a.date)
        if (a.date) return -1
        if (b.date) return 1
        return a.title.localeCompare(b.title)
      })
  }
})
