'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { TAG_FILTER_ORDER } from '@/lib/tags'

interface TagFilterProps {
  tags: string[]
}

export function TagFilter({ tags }: TagFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentTag = searchParams.get('tag') ?? ''

  const setTag = (tag: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (tag) {
      params.set('tag', tag)
      params.delete('page')
    } else {
      params.delete('tag')
      params.delete('page')
    }
    const query = params.toString()
    router.push(query ? `/?${query}` : '/')
  }

  const available = new Set(tags)
  const orderedTags = TAG_FILTER_ORDER.filter((tag) => available.has(tag))

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setTag('')}
        className={`rounded-sm border-2 px-3 py-1.5 text-sm font-medium transition-shadow ${
          !currentTag
            ? 'border-black bg-black text-white shadow-[3px_3px_0px_#000] dark:border-white dark:bg-white dark:text-black dark:shadow-[3px_3px_0px_#fff]'
            : 'border-black bg-white text-black hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]'
        }`}
      >
        All
      </button>
      {orderedTags.map((tag) => (
        <button
          key={tag}
          type="button"
          onClick={() => setTag(tag)}
          className={`rounded-sm border-2 px-3 py-1.5 text-sm font-medium transition-shadow ${
            currentTag === tag
              ? 'border-black bg-black text-white shadow-[3px_3px_0px_#000] dark:border-white dark:bg-white dark:text-black dark:shadow-[3px_3px_0px_#fff]'
              : 'border-black bg-white text-black hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  )
}
