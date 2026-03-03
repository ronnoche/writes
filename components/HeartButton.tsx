'use client'

import { useEffect, useState } from 'react'

const HEARTS_KEY = 'microblog-hearted'

function getHeartedSlugs(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(HEARTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function addHeartedSlug(slug: string) {
  const slugs = getHeartedSlugs()
  if (slugs.includes(slug)) return
  slugs.push(slug)
  localStorage.setItem(HEARTS_KEY, JSON.stringify(slugs))
}

interface HeartButtonProps {
  slug: string
}

export function HeartButton({ slug }: HeartButtonProps) {
  const [count, setCount] = useState<number | null>(null)
  const [hearted, setHearted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const slugs = getHeartedSlugs()
    const hasHearted = slugs.includes(slug)
    setHearted(hasHearted)

    fetch(`/api/hearts/${slug}`)
      .then((res) => res.json())
      .then((data) => {
        const serverCount = data.count ?? 0
        setCount(hasHearted ? Math.max(serverCount, 1) : serverCount)
      })
      .catch(() => setCount(hasHearted ? 1 : 0))
  }, [slug])

  const handleClick = async () => {
    if (hearted || loading) return
    setCount((prev) => (prev ?? 0) + 1)
    addHeartedSlug(slug)
    setHearted(true)
    setLoading(true)
    try {
      const res = await fetch(`/api/hearts/${slug}`, { method: 'POST' })
      const data = await res.json()
      setCount((prev) => Math.max(prev ?? 0, data.count ?? 0))
    } catch {
      // ignore
    } finally {
      setLoading(false)
    }
  }

  if (count === null) return null

  const displayCount = !hearted && count === 0 ? '+1' : count

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={hearted || loading}
      aria-label={hearted ? 'Already hearted' : 'Add a heart'}
      className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium ${
        hearted || loading
          ? 'cursor-not-allowed bg-transparent text-stone-500 dark:text-stone-500'
          : 'group bg-transparent text-stone-600 transition-colors transition-transform duration-150 ease-out hover:text-red-500 dark:text-stone-300 dark:hover:text-red-400'
      }`}
    >
      <span
        className={`text-xl ${
          hearted || loading
            ? 'text-red-500'
            : 'transform transition-transform duration-150 ease-out group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:text-red-500'
        }`}
      >
        {hearted ? '♥' : '♡'}
      </span>
      <span
        className={
          hearted || loading
            ? ''
            : 'transform transition-transform duration-150 ease-out group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:text-red-500'
        }
      >
        {displayCount}
      </span>
    </button>
  )
}
