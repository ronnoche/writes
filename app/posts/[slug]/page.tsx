import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts } from '@/lib/posts'
import { HeartButton } from '@/components/HeartButton'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const allPosts = getAllPosts()
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const postIndex = allPosts.findIndex((item) => item.slug === slug)
  const previousPost =
    postIndex >= 0 && postIndex < allPosts.length - 1
      ? allPosts[postIndex + 1]
      : null
  const nextPost = postIndex > 0 ? allPosts[postIndex - 1] : null

  return (
    <article className="mx-auto max-w-3xl px-6 py-12">
      <Link
        href="/"
        className="mb-8 inline-block text-sm font-medium text-stone-600 underline dark:text-stone-400"
      >
        ← Back
      </Link>

      <header className="mb-8">
        <div className="mb-4 flex flex-wrap gap-2">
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
        <h1 className="font-heading text-3xl font-bold text-black dark:text-white">
          {post.title}
        </h1>
        <time
          dateTime={post.date}
          className="mt-2 block text-sm text-stone-500 dark:text-stone-500"
        >
          {post.date}
        </time>
      </header>

      {post.image && (
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-sm border-2 border-black dark:border-white">
          <Image
            src={post.image}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>
      )}

      <div
        className="post-content [&_h2]:font-heading [&_h3]:font-heading [&_a]:text-black [&_a]:underline [&_a]:hover:no-underline dark:[&_a]:text-white [&_blockquote]:mt-4 [&_blockquote]:border-l-4 [&_blockquote]:border-black [&_blockquote]:pl-4 [&_blockquote]:italic dark:[&_blockquote]:border-white [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-bold [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_p]:leading-7 [&_pre]:mt-4 [&_pre]:overflow-x-auto [&_pre]:rounded-sm [&_pre]:border [&_pre]:border-black [&_pre]:bg-stone-100 [&_pre]:p-4 [&_pre]:text-sm dark:[&_pre]:border-white dark:[&_pre]:bg-stone-800 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="mt-12 border-t-2 border-black pt-8 dark:border-white">
        <nav
          className="flex items-center justify-between gap-4"
          aria-label="Post navigation"
        >
          {previousPost ? (
            <Link
              href={`/posts/${previousPost.slug}`}
              className="rounded-sm border-2 border-black bg-white px-4 py-2 text-sm font-medium text-black transition-shadow hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]"
            >
              ← Previous
            </Link>
          ) : (
            <span className="cursor-not-allowed rounded-sm border-2 border-stone-300 bg-stone-100 px-4 py-2 text-sm text-stone-400 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-500">
              ← Previous
            </span>
          )}

          <HeartButton slug={slug} />

          {nextPost ? (
            <Link
              href={`/posts/${nextPost.slug}`}
              className="rounded-sm border-2 border-black bg-white px-4 py-2 text-sm font-medium text-black transition-shadow hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]"
            >
              Next →
            </Link>
          ) : (
            <span className="cursor-not-allowed rounded-sm border-2 border-stone-300 bg-stone-100 px-4 py-2 text-sm text-stone-400 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-500">
              Next →
            </span>
          )}
        </nav>
      </div>
    </article>
  )
}
