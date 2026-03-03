import Link from 'next/link'
import type { PaginationProps } from '@/lib/types'

export function Pagination({
  currentPage,
  totalPages,
  basePath,
  tag,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const prevPage = currentPage > 1 ? currentPage - 1 : null
  const nextPage = currentPage < totalPages ? currentPage + 1 : null

  const href = (page: number) => {
    const params = new URLSearchParams()
    if (tag) params.set('tag', tag)
    params.set('page', String(page))
    return `${basePath}?${params.toString()}`
  }

  return (
    <nav
      className="flex items-center justify-center gap-2 py-8"
      aria-label="Pagination"
    >
      {prevPage ? (
        <Link
          href={href(prevPage)}
          className="rounded-sm border-2 border-black bg-white px-4 py-2 text-sm font-medium text-black transition-shadow hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]"
        >
          Previous
        </Link>
      ) : (
        <span className="cursor-not-allowed rounded-sm border-2 border-stone-300 bg-stone-100 px-4 py-2 text-sm text-stone-400 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-500">
          Previous
        </span>
      )}
      <span className="px-2 text-sm text-stone-600 dark:text-stone-400">
        Page {currentPage} of {totalPages}
      </span>
      {nextPage ? (
        <Link
          href={href(nextPage)}
          className="rounded-sm border-2 border-black bg-white px-4 py-2 text-sm font-medium text-black transition-shadow hover:shadow-[3px_3px_0px_#000] dark:border-white dark:bg-stone-800 dark:text-white dark:hover:shadow-[3px_3px_0px_#fff]"
        >
          Next
        </Link>
      ) : (
        <span className="cursor-not-allowed rounded-sm border-2 border-stone-300 bg-stone-100 px-4 py-2 text-sm text-stone-400 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-500">
          Next
        </span>
      )}
    </nav>
  )
}
