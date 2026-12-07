---
title: Blog
---

<script setup lang="ts">
import { data as articles } from './.vitepress/loaders/articles.data'

function formatDate(date: string) {
  if (!date) return ''

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(`${date}T12:00:00Z`))
}
</script>

# Blog

Notes, tutorials, project write-ups, and things I learn along the way.

<div v-if="articles.length" class="article-list">
  <article v-for="article in articles" :key="article.url" class="article-card">
    <time v-if="article.date" class="article-date" :datetime="article.date">
      {{ formatDate(article.date) }}
    </time>
    <h2>
      <a :href="article.url">{{ article.title }}</a>
    </h2>
    <p v-if="article.description">{{ article.description }}</p>
  </article>
</div>

<p v-else class="article-empty">No articles published yet.</p>
