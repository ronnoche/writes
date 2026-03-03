'use client'

import { useState } from 'react'
import type { Post } from '@/lib/types'
import { PostCard } from './PostCard'

interface PostListProps {
  posts: Post[]
}

const PAGE_SIZE = 10

export function PostList({ posts }: PostListProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  if (posts.length === 0) {
    return (
      <p className="mt-8 py-12 text-center text-stone-500 dark:text-stone-300">
        No posts yet.
      </p>
    )
  }

  const visiblePosts = posts.slice(0, visibleCount)
  const hasMore = visibleCount < posts.length

  return (
    <div className="mt-8">
      <div className="grid gap-6 sm:grid-cols-1">
        {visiblePosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {hasMore ? (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
            className="rounded-sm border-2 border-black bg-white px-4 py-2 text-sm font-medium text-black transition-shadow hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]"
          >
            Load more posts
          </button>
        </div>
      ) : (
        <p className="mt-8 text-center text-sm text-stone-600 dark:text-stone-200">
          Congrats! You&apos;ve scrolled far down. No more thoughts.
        </p>
      )}
    </div>
  )
}

