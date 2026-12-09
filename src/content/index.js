import { montarPosts } from '../lib/blog.js'

const arquivos = import.meta.glob('./blog/*.md', { query: '?raw', import: 'default', eager: true })
export const posts = montarPosts(arquivos)
export const buscarPost = (slug) => posts.find((p) => p.slug === slug)
