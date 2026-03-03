import { Suspense } from 'react'
import { getAllPosts, getUniqueTags, filterPostsByTag } from '@/lib/posts'
import { TagFilter } from '@/components/TagFilter'
import { PostList } from '@/components/PostList'

interface PageProps {
  searchParams: Promise<{ tag?: string; page?: string }>
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams
  const tag = params.tag ?? ''

  const allPosts = getAllPosts()
  const filtered = filterPostsByTag(allPosts, tag)
  const tags = getUniqueTags(allPosts)

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-black dark:text-white">
          In My Head
        </h1>
        <p className="mt-2 text-stone-600 dark:text-stone-400">
          Making sense of the noise. Thoughts, written down before they disappear.
        </p>
      </div>

      <Suspense fallback={<div className="h-10" />}>
        <TagFilter tags={tags} />
      </Suspense>

      <PostList posts={filtered} />
    </div>
  )
}
