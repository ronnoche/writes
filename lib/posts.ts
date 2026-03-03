import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'
import type { Post, PostType } from './types'
import { TAG_ALIASES, TAG_FILTER_ORDER } from './tags'

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')
const POSTS_PER_PAGE = 10

function getSlugFromFilename(filename: string): string {
  return filename.replace(/\.md$/, '')
}

function parseFrontmatter(
  data: Record<string, unknown>
): Omit<Post, 'slug' | 'content'> {
  const rawTags = Array.isArray(data.tags) ? data.tags : []
  const tags = Array.from(
    new Set(
      rawTags
        .map((tag) => String(tag).trim())
        .map((tag) => TAG_ALIASES[tag] ?? tag)
        .filter((tag): tag is (typeof TAG_FILTER_ORDER)[number] =>
          TAG_FILTER_ORDER.includes(tag as (typeof TAG_FILTER_ORDER)[number])
        )
    )
  )
  const type = (data.type === 'short' ? 'short' : 'long') as PostType
  return {
    title: String(data.title ?? 'Untitled'),
    date: String(data.date ?? ''),
    tags: tags.length ? tags : ['Misc'],
    type,
    description: String(data.description ?? data.excerpt ?? ''),
    image: data.image ? String(data.image) : undefined,
  }
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.md'))
  const posts: Post[] = []

  for (const file of files) {
    const slug = getSlugFromFilename(file)
    const fullPath = path.join(POSTS_DIR, file)
    const raw = fs.readFileSync(fullPath, 'utf-8')
    const { data, content } = matter(raw)
    const meta = parseFrontmatter(data)
    const html = marked.parse(content) as string
    posts.push({ slug, ...meta, content: html })
  }

  posts.sort((a, b) => (b.date > a.date ? 1 : -1))
  return posts
}

export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(POSTS_DIR, `${slug}.md`)
  if (!fs.existsSync(fullPath)) return null
  const raw = fs.readFileSync(fullPath, 'utf-8')
  const { data, content } = matter(raw)
  const meta = parseFrontmatter(data)
  const html = marked.parse(content) as string
  return { slug, ...meta, content: html }
}

export function getUniqueTags(posts: Post[]): string[] {
  const set = new Set<string>()
  for (const p of posts) p.tags.forEach((t) => set.add(t))
  return TAG_FILTER_ORDER.filter((tag) => set.has(tag))
}

export function filterPostsByTag(posts: Post[], tag: string): Post[] {
  if (!tag) return posts
  return posts.filter((p) => p.tags.includes(tag))
}

export function paginatePosts(
  posts: Post[],
  page: number
): { posts: Post[]; totalPages: number } {
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  const safePage = Math.max(1, Math.min(page, totalPages))
  const start = (safePage - 1) * POSTS_PER_PAGE
  const slice = posts.slice(start, start + POSTS_PER_PAGE)
  return { posts: slice, totalPages }
}

export { POSTS_PER_PAGE }
export { TAG_FILTER_ORDER }
