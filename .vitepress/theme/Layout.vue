<script setup lang="ts">
import { useData } from 'vitepress'

const { page, site, frontmatter } = useData()

function formatDate(date: string) {
  if (!date) return ''

  const isoDate = date.match(/^(\d{4}-\d{2}-\d{2})/)
  if (!isoDate) return date

  const parsed = new Date(`${isoDate[1]}T12:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date

  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC'
  }).format(parsed)
}

function getArticleDate(value: unknown) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? '' : value.toISOString().slice(0, 10)
  }
  if (!value) return ''

  const match = String(value).trim().match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : ''
}

const navigation = [
  { label: 'Home', href: '/', page: 'index.md' },
  { label: 'Blog', href: '/blog', page: 'blog.md' },
  { label: 'Contacts', href: '/contacts', page: 'contacts.md' },
  { label: 'Friends', href: '/friends', page: 'friends.md' }
]
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <a class="brand" href="/" aria-label="Go to home">
        <span class="brand-avatar" aria-hidden="true"><img class="brand-avatar" src="/avatar.png"></span>
        <span>{{ site.title }}</span>
      </a>
      <span class="header-caption">Personal portfolio</span>
    </header>

    <div class="page-frame">
      <aside class="sidebar" aria-label="Main navigation">
        <p class="sidebar-heading">Explore</p>
        <nav class="sidebar-nav">
          <a
            v-for="item in navigation"
            :key="item.href"
            :href="item.href"
            class="sidebar-link"
            :class="{ active: page.relativePath === item.page }"
            :aria-current="page.relativePath === item.page ? 'page' : undefined"
          >
            <span class="nav-indicator" aria-hidden="true"></span>
            {{ item.label }}
          </a>
        </nav>
        <div class="sidebar-note">
          <span>Inspired by <a href="https://baoshuo.ren">baoshuo.ren</a></span>
          <span><a href="https://icp.gov.moe/?keyword=20250976">萌ICP备20250976号</a></span>
        </div>
      </aside>

      <main class="main-content">
        <article :class="page.relativePath.startsWith('blog/') ? 'markdown-body' : 'page-content'">
          <div
            v-if="page.relativePath.startsWith('blog/') && (frontmatter.cover || frontmatter.coverImage || frontmatter.image)"
            class="article-cover-detail"
          >
            <img
              :src="frontmatter.cover || frontmatter.coverImage || frontmatter.image"
              :alt="frontmatter.title || ''"
            >
          </div>
          <time
            v-if="page.relativePath.startsWith('blog/') && getArticleDate(frontmatter.date || frontmatter.publishDate || frontmatter.publishedAt)"
            class="article-detail-date"
            :datetime="getArticleDate(frontmatter.date || frontmatter.publishDate || frontmatter.publishedAt)"
          >
            Published on {{ formatDate(getArticleDate(frontmatter.date || frontmatter.publishDate || frontmatter.publishedAt)) }}
          </time>
          <Content />
        </article>
        <footer class="site-footer">
          <span>Made with VitePress</span>
          <span>·</span>
          <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
      </main>
    </div>
  </div>
</template>
