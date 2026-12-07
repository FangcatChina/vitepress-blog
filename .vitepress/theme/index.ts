// https://vitepress.dev/guide/custom-theme
import Layout from './Layout.vue'
import type { Theme } from 'vitepress'
import 'github-markdown-css/github-markdown-light.css'
import './style.css'

export default {
  Layout
} satisfies Theme

