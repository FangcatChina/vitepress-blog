---
title: Blog
---

<script setup lang="ts">
import { data as articles } from './.vitepress/loaders/articles.data'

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
</script>

# Blog

Notes, tutorials, project write-ups, and things I learn along the way.

<div v-if="articles.length" class="article-list">
  <article v-for="article in articles" :key="article.url" class="article-card">
    <a v-if="article.cover" :href="article.url" class="article-cover" aria-hidden="true">
      <img :src="article.cover" :alt="''" loading="lazy">
    </a>
    <div class="article-card-copy">
      <time v-if="article.date" class="article-date" :datetime="article.date">
        {{ formatDate(article.date) }}
      </time>
      <h2>
        <a :href="article.url">{{ article.title }}</a>
      </h2>
      <p v-if="article.description">{{ article.description }}</p>
    </div>
  </article>
</div>

<p v-else class="article-empty">No articles published yet.</p>
