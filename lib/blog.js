import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

function estimateReadingMinutes(content) {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

export function getAllPostSlugs() {
  if (!fs.existsSync(BLOG_DIR)) return []
  return fs
    .readdirSync(BLOG_DIR)
    .filter(file => file.endsWith('.mdx') || file.endsWith('.md'))
    .map(file => file.replace(/\.mdx?$/, ''))
}

export function getPostBySlug(slug) {
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) return null
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`)
  const mdPath = path.join(BLOG_DIR, `${slug}.md`)
  const fullPath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null
  if (!fullPath) return null

  const raw = fs.readFileSync(fullPath, 'utf-8')
  const { data, content } = matter(raw)

  return {
    slug,
    title: data.title || slug,
    description: data.description || '',
    publishedAt: data.publishedAt || '2026-01-01',
    updatedAt: data.updatedAt || data.publishedAt || '2026-01-01',
    category: data.category || 'Clinical Nutrition',
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingMinutes: estimateReadingMinutes(content),
    content,
  }
}

export function getAllPosts() {
  return getAllPostSlugs()
    .map(getPostBySlug)
    .filter(Boolean)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}
