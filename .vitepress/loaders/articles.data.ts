import { createContentLoader } from 'vitepress'

interface Article {
  title: string
  description: string
  date: string
  cover: string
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
        const rawDate = post.frontmatter.date || post.frontmatter.publishDate || post.frontmatter.publishedAt
        let date = ''
        if (rawDate instanceof Date) {
          date = Number.isNaN(rawDate.getTime()) ? '' : rawDate.toISOString().slice(0, 10)
        } else if (rawDate) {
          const value = String(rawDate).trim()
          const isoDate = value.match(/^(\d{4}-\d{2}-\d{2})/)
          date = isoDate ? isoDate[1] : ''
        }
        const cover = post.frontmatter.cover || post.frontmatter.coverImage || post.frontmatter.image || ''

        return {
          title,
          description: post.frontmatter.description || '',
          date,
          cover: String(cover),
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
