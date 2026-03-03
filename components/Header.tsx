import Link from 'next/link'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  return (
    <header className="border-b-2 border-black bg-stone-100 px-6 py-4 dark:border-white dark:bg-stone-800">
      <div className="mx-auto flex max-w-3xl items-center justify-between">
        <Link
          href="/"
          className="font-heading text-xl font-bold text-black dark:text-white"
        >
          Ron Writes
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
