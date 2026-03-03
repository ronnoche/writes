import Image from 'next/image'
import Link from 'next/link'
import type { Post } from '@/lib/types'

interface PostCardProps {
  post: Post
}

function firstSentenceFromHtml(html: string, maxWords = 25): string {
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!text) return ''

  const match = text.match(/([.!?])\s/)
  const sentence = match ? text.slice(0, (match.index ?? 0) + 1) : text

  const words = sentence.split(' ').filter(Boolean)
  if (words.length <= maxWords) return sentence

  return words.slice(0, maxWords).join(' ') + '…'
}

export function PostCard({ post }: PostCardProps) {
  const preview = firstSentenceFromHtml(post.content)

  return (
    <article className="border-2 border-black bg-white shadow-[4px_4px_0px_#000] transition-shadow hover:shadow-[6px_6px_0px_#000] dark:border-white dark:bg-stone-800 dark:shadow-[4px_4px_0px_#fff] dark:hover:shadow-[6px_6px_0px_#fff]">
      <div className="flex h-full flex-col">
        <div className="mb-2 flex flex-wrap gap-2 p-4 pb-0">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/?tag=${encodeURIComponent(tag)}`}
              className="rounded-sm border border-black bg-stone-100 px-2 py-0.5 text-xs font-medium underline-offset-2 hover:underline dark:border-white dark:bg-stone-800"
            >
              {tag}
            </Link>
          ))}
        </div>
        <Link href={`/posts/${post.slug}`} className="block flex-1">
          {post.image && (
            <div className="relative h-48 w-full overflow-hidden border-y-2 border-black dark:border-white">
              <Image
                src={post.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>
          )}
          <div className="flex h-full flex-col p-4">
            <h2 className="font-heading text-lg font-bold text-black dark:text-white">
              {post.title}
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
              {preview || post.description}
            </p>
            <div className="mt-3 flex items-end justify-between gap-2">
              <time
                dateTime={post.date}
                className="block text-xs text-stone-500 dark:text-stone-400"
              >
                {post.date}
              </time>
              <span className="ml-auto text-xs font-semibold text-stone-700 underline underline-offset-2 dark:text-stone-100">
                Read →
              </span>
            </div>
          </div>
        </Link>
      </div>
    </article>
  )
}
