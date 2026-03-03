export function Footer() {
  return (
    <footer className="border-t-2 border-black bg-stone-100 px-6 py-6 dark:border-white dark:bg-stone-800">
      <div className="font-body mx-auto flex max-w-3xl flex-col items-center justify-between gap-1 text-xs text-stone-600 dark:text-stone-300 sm:flex-row sm:items-center">
        <p className="text-center sm:text-left">
          COPYRIGHT © {new Date().getFullYear()}{' '}
          <a
            href="https://ronnoche.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
          >
            ronnoche.dev
          </a>{' '}
          ALL RIGHTS RESERVED.
        </p>
        <p className="text-center sm:text-right">
          CONTENT LICENSE: CREATIVE COMMONS BY-NC 4.0
        </p>
      </div>
    </footer>
  )
}
